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
type Prefs = { email: string; updates: boolean; photos: boolean; appts: boolean; weekly: boolean; email_weekly?: boolean; email_instant?: boolean; email_daily?: boolean };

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

// Email through Resend (needs the RESEND_API_KEY function secret). Quietly skips if it isn't set.
async function mail(to: string[], subject: string, html: string) {
  const key = env('RESEND_API_KEY');
  if (!key || !to.length) return 0;
  let n = 0;
  for (const addr of to) {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: 'Bump Crew <hello@babylax.app>', to: [addr], subject, html }) });
    if (r.ok) n++; else console.error('email failed', addr, r.status, await r.text());
  }
  return n;
}
const esc = (t: string) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
const shell = (title: string, inner: string) => `<div style="background:#eceee9;padding:24px 14px;color:#262a26"><div style="max-width:520px;margin:0 auto;background:#f8f8f4;border-radius:18px;padding:24px 22px;font:16px/1.55 Helvetica,Arial,sans-serif">
<p style="font:700 12px Helvetica,Arial,sans-serif;color:#42584b;margin:0 0 6px;letter-spacing:.08em;text-transform:uppercase">The Bump Crew</p>
<h1 style="font:400 28px/1.2 Georgia,serif;margin:0 0 14px">${esc(title)}</h1>${inner}
<p style="margin:22px 0 0"><a href="${SITE}" style="background:#42584b;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px;display:inline-block">Open Bump Crew</a></p>
<p style="font-size:13px;color:#6b716b;margin:18px 0 0">You can change which emails you get in the Crew tab of the app.</p></div></div>`;
let prefsCache: Record<string, Prefs> = {};

async function send(emails: string[], msg: { title: string; body: string; url: string; tag?: string }) {
  if (!emails.length) return 0;
  const byEmail = emails.filter(e => prefsCache[e]?.email_instant === true && prefsCache[e]?.email_daily !== true);
  if (byEmail.length) await mail(byEmail, msg.title, shell(msg.title, `<p style="margin:0">${esc(msg.body)}</p>`));
  // People who want one email a day: save it for tonight.
  const daily = emails.filter(e => prefsCache[e]?.email_daily === true);
  if (daily.length) await sb.from('email_queue').insert(daily.map(e => ({ email: e, title: msg.title, body: msg.body, url: msg.url })));
  const { data: subs } = await sb.from('push_subs').select('*').in('email', emails);
  let sent = 0;
  for (const s of subs ?? []) {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(msg), { TTL: 60 * 60 * 24 });
      sent++;
    } catch (e: any) {
      console.error('push failed', e?.statusCode, String(e?.body || e?.message || e).slice(0, 300), String(s.endpoint).slice(0, 60));
      if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from('push_subs').delete().eq('endpoint', s.endpoint);
    }
  }
  return sent;
}

// The weekly email: what happened in the last 7 days, only what each person is allowed to see.
async function digest(members: Member[], prefs: Record<string, Prefs>, settings: any, w: number, food: string) {
  const since = new Date(Date.now() - 7 * 864e5).toISOString();
  const [p, ph, f, mw] = await Promise.all([
    sb.from('posts').select('*').gte('created_at', since).order('created_at'),
    sb.from('photos').select('week,author_email').gte('created_at', since),
    sb.from('firsts').select('title,happened_on').gte('created_at', since),
    sb.from('mom_week').select('kind,text').eq('week', w - 1),
  ]);
  const name = (e: string) => members.find(m => m.email === e)?.display_name || e.split('@')[0];
  const mom = settings.mom || 'Mom';
  const KW: Record<string, string> = { craving: 'Craving', cant: "Can't stand", symptom: 'Symptom', mood: 'Mood', loving: 'Loving', sleep: 'Sleep', weird: 'Weirdest moment' };
  let n = 0;
  for (const m of members) {
    if (prefs[m.email]?.email_weekly === false) continue;
    const parent = m.relation === 'mom' || m.relation === 'partner';
    const posts = (p.data ?? []).filter((x: any) => x.visibility === 'everyone' || (x.visibility === 'parents' && parent) || x.author_email === m.email);
    const parts: string[] = [];
    parts.push(`<p style="margin:0 0 14px">${esc(settings.nick || 'Baby')} is about the size of ${esc(an(food))}.</p>`);
    const mwItems = (mw.data ?? []).map((x: any) => `<li><b>${esc(KW[x.kind] || x.kind)}:</b> ${esc(x.text)}</li>`);
    if (mwItems.length) parts.push(`<h2 style="font:400 20px Georgia,serif;margin:16px 0 6px">Last week, ${esc(mom)} was…</h2><ul style="margin:0;padding-left:20px">${mwItems.join('')}</ul>`);
    if (posts.length) parts.push(`<h2 style="font:400 20px Georgia,serif;margin:16px 0 6px">Updates</h2><ul style="margin:0;padding-left:20px">${posts.map((x: any) => `<li>${esc(clip(x.text, 200))} <span style="color:#6b716b">· ${esc(name(x.author_email))}</span></li>`).join('')}</ul>`);
    if ((ph.data ?? []).length) parts.push(`<p style="margin:16px 0 0">${(ph.data ?? []).length === 1 ? 'A new bump photo was' : (ph.data ?? []).length + ' new bump photos were'} added.</p>`);
    if ((f.data ?? []).length) parts.push(`<h2 style="font:400 20px Georgia,serif;margin:16px 0 6px">Firsts</h2><ul style="margin:0;padding-left:20px">${(f.data ?? []).map((x: any) => `<li>${esc(x.title)}</li>`).join('')}</ul>`);
    n += await mail([m.email], `${w} weeks: this week with ${settings.nick || 'Baby'}`, shell(`${w} weeks today`, parts.join('')));
  }
  return n;
}

Deno.serve(async req => {
  const o = req.headers.get('Origin') || '';
  const cors = { 'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : SITE, 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const body = await req.json().catch(() => ({}));
  const cfg = await config();
  // The app asks for the public key (safe to share) when someone turns notifications on.
  if (body.type === 'vapid') return new Response(JSON.stringify({ key: cfg.vapid_public }), { headers: { ...cors, 'content-type': 'application/json' } });
  // "Send me a test": a signed-in person tests their own phone.
  if (body.type === 'test') {
    let email = '';
    if (req.headers.get('x-bump-secret') === cfg.notify_secret) email = String(body.email || '');
    else { const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, ''); const { data } = await sb.auth.getUser(jwt); email = data?.user?.email?.toLowerCase() || ''; }
    if (!email) return new Response('unauthorized', { status: 401, headers: cors });
    const n = await send([email], { title: 'Bump Crew test', body: 'Notifications are working on this device. 🎉', url: './#crew', tag: 'test' });
    return new Response(JSON.stringify({ sent: n }), { headers: { ...cors, 'content-type': 'application/json' } });
  }
  if (!cfg.notify_secret || req.headers.get('x-bump-secret') !== cfg.notify_secret) return new Response('unauthorized', { status: 401 });
  const { members, prefs, settings } = await load();
  prefsCache = prefs;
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
        sent += await digest(members, prefs, settings, w, food);
      }
    }
  } else if (body.type === 'evening') {
    // Tonight's email: everything each person was notified about today, in one message.
    const { data: q } = await sb.from('email_queue').select('*').order('created_at');
    const by: Record<string, any[]> = {};
    (q ?? []).forEach((r: any) => (by[r.email] ||= []).push(r));
    for (const [addr, rows] of Object.entries(by)) {
      const ok = prefs[addr]?.email_daily === true
        ? await mail([addr], rows.length === 1 ? `Today in Bump Crew: ${rows[0].title}` : `Today in Bump Crew: ${rows.length} updates`,
            shell('Today in Bump Crew', rows.map(r => `<p style="margin:0 0 14px"><b>${esc(r.title)}</b><br>${esc(r.body)}</p>`).join('')))
        : 1;
      // Keep them for tomorrow if the email couldn't go out (e.g. no email key yet).
      if (ok) { await sb.from('email_queue').delete().in('id', rows.map(r => r.id)); sent += ok; }
    }
    await sb.from('email_queue').delete().lt('created_at', new Date(Date.now() - 3 * 864e5).toISOString());
  }
  return new Response(JSON.stringify({ sent }), { headers: { 'content-type': 'application/json' } });
});
