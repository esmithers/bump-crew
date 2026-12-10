// Bump Crew notifications.
// Called by two Database Webhooks (new post, new photo) and once a day by a scheduled job.
// It decides who gets each notification using:
//   1. each person's own choices (notif_prefs),
//   2. the family rules on the settings row (fam_photos, fam_appts),
//   3. each post's own "notify" setting (everyone / just the parents / no one).
import webpush from 'npm:web-push@3.6.7';
import { createClient } from 'npm:@supabase/supabase-js@2';

const env = (k: string) => Deno.env.get(k) ?? '';
const sb = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'));

// Keys live in the locked push_config table. The first call makes them, so nobody copies secrets by hand.
async function config() {
  const { data } = await sb.from('push_config').select('*').eq('id', 1).maybeSingle();
  let c = data || { id: 1 };
  if (!c.vapid_public || !c.vapid_private) {
    const k = webpush.generateVAPIDKeys();
    await sb.from('push_config').upsert({ id: 1, vapid_public: k.publicKey, vapid_private: k.privateKey });
    const again = await sb.from('push_config').select('*').eq('id', 1).maybeSingle();
    c = again.data || { ...c, vapid_public: k.publicKey, vapid_private: k.privateKey };
  }
  webpush.setVapidDetails('mailto:hello@babylax.app', c.vapid_public, c.vapid_private);
  return c;
}
const SITE = 'https://babylax.app', ORIGINS = [SITE, 'https://babylax.pages.dev'];
const TZ = env('BUMP_TIMEZONE') || 'America/Chicago';

const FOOD = ['poppy seed','sesame seed','lentil','blueberry','raspberry','cherry','kumquat','fig','lime','lemon','nectarine','apple','avocado','pear','bell pepper','mango','banana','carrot','spaghetti squash','grapefruit','ear of corn','cauliflower','head of lettuce','rutabaga','eggplant','butternut squash','cabbage','coconut','jicama','pineapple','cantaloupe','honeydew','romaine head','bunch of chard','leek','mini watermelon','small pumpkin'];
const an = (t: string) => (/^[aeiou]/i.test(t) ? 'an ' : 'a ') + t;
const KIND: Record<string, string> = { update: 'Update', appt: 'Appointment', first: 'First!', craving: 'Craving' };

type Member = { email: string; display_name: string | null; relation: string };
type Prefs = { email: string; updates: boolean; photos: boolean; appts: boolean; weekly: boolean };

function todayIn(tz: string, plusDays = 0): string {
  const d = new Date(Date.now() + plusDays * 864e5);
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
const daysBetween = (a: string, b: string) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);
const clip = (s: string, n = 140) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

async function load() {
  const [m, p, s] = await Promise.all([
    sb.from('members').select('email,display_name,relation'),
    sb.from('notif_prefs').select('*'),
    sb.from('settings').select('*').eq('id', 1).maybeSingle(),
  ]);
  const prefs: Record<string, Prefs> = {};
  (p.data ?? []).forEach((r: Prefs) => (prefs[r.email] = r));
  return { members: (m.data ?? []) as Member[], prefs, settings: s.data ?? {} };
}

// category: which personal choice applies. audience: 'everyone' | 'parents'. famKey: settings flag that family must have on.
function pick(members: Member[], prefs: Record<string, Prefs>, opts: { category: keyof Prefs; audience?: string; famKey?: string; settings: any; exclude?: string }) {
  return members.filter(m => {
    if (m.email === opts.exclude) return false;
    const p = prefs[m.email];
    if (p && p[opts.category] === false) return false;
    const parent = m.relation === 'partner' || m.relation === 'mom';
    if (opts.audience === 'parents' && !parent) return false;
    if (!parent && opts.famKey && opts.settings[opts.famKey] === false) return false;
    return true;
  }).map(m => m.email);
}

async function send(emails: string[], msg: { title: string; body: string; url: string; tag?: string }) {
  if (!emails.length) return 0;
  const { data: subs } = await sb.from('push_subs').select('*').in('email', emails);
  let sent = 0;
  for (const s of subs ?? []) {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(msg), { TTL: 60 * 60 * 24 });
      sent++;
    } catch (e: any) {
      if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from('push_subs').delete().eq('endpoint', s.endpoint);
    }
  }
  return sent;
}

Deno.serve(async req => {
  const o = req.headers.get('Origin') || '';
  const cors = { 'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : SITE, 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const body = await req.json().catch(() => ({}));
  const cfg = await config();
  // The app asks for the public key (safe to share) when someone turns notifications on.
  if (body.type === 'vapid') return new Response(JSON.stringify({ key: cfg.vapid_public }), { headers: { ...cors, 'content-type': 'application/json' } });
  if (!cfg.notify_secret || req.headers.get('x-bump-secret') !== cfg.notify_secret) return new Response('unauthorized', { status: 401 });
  const { members, prefs, settings } = await load();
  const name = (email: string) => members.find(m => m.email === email)?.display_name || email.split('@')[0];
  let sent = 0;

  if (body.table === 'posts' && body.type === 'INSERT') {
    const p = body.record;
    if (p.notify !== 'none' && p.visibility !== 'me') {
      const isAppt = p.kind === 'appt';
      const to = pick(members, prefs, { category: 'updates', audience: p.visibility === 'parents' ? 'parents' : p.notify, famKey: isAppt ? 'fam_appts' : undefined, settings, exclude: p.author_email });
      sent = await send(to, { title: `${name(p.author_email)} · ${KIND[p.kind] || 'Update'}`, body: clip(p.text), url: './#updates', tag: 'post-' + p.id });
    }
  } else if (body.table === 'photos' && body.type === 'INSERT') {
    const p = body.record;
    const to = pick(members, prefs, { category: 'photos', famKey: 'fam_photos', settings, exclude: p.author_email });
    sent = await send(to, { title: 'New bump photo', body: `${name(p.author_email)} added a week ${p.week} photo.`, url: './#photos', tag: 'photo-' + p.id });
  } else if (body.type === 'daily') {
    const tomorrow = todayIn(TZ, 1), today = todayIn(TZ);
    // Appointment reminders for tomorrow.
    const { data: appts } = await sb.from('posts').select('*').eq('kind', 'appt').eq('date', tomorrow);
    for (const a of appts ?? []) {
      // Private appointments remind only the person who posted them.
      const to = a.visibility === 'me'
        ? (prefs[a.author_email]?.appts === false ? [] : [a.author_email])
        : a.notify === 'none' ? [] : pick(members, prefs, { category: 'appts', audience: a.visibility === 'parents' ? 'parents' : a.notify, famKey: 'fam_appts', settings });
      sent += await send(to, { title: 'Tomorrow', body: clip(a.text), url: './#updates', tag: 'appt-' + a.id });
    }
    // New week note.
    if (settings.due && !settings.born) {
      const lmp = new Date(Date.parse(settings.due + 'T00:00:00Z') - 280 * 864e5).toISOString().slice(0, 10);
      const days = daysBetween(lmp, today);
      if (days > 0 && days % 7 === 0) {
        const w = days / 7, food = FOOD[Math.min(Math.max(w, 4), 40) - 4];
        const who = settings.mom ? settings.mom + ' is' : "We're";
        const to = pick(members, prefs, { category: 'weekly', settings });
        sent += await send(to, { title: `${w} weeks today!`, body: `${who} ${w} weeks along. ${settings.nick || 'Baby'} is about the size of ${an(food)}.`, url: './#home', tag: 'week-' + w });
      }
    }
  }
  return new Response(JSON.stringify({ sent }), { headers: { 'content-type': 'application/json' } });
});
