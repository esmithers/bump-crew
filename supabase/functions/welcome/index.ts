// Sends the Bump Crew welcome email to someone on the crew list.
// Called by the app when an admin adds someone, or taps "Resend invite".
// Uses Supabase's "Invite user" email template, sent through your SMTP settings.
import { createClient } from 'npm:@supabase/supabase-js@2';

const SITE = 'https://babylax.app';
const ORIGINS = [SITE, 'https://babylax.pages.dev'];
let cors: Record<string, string> = {
  'Access-Control-Allow-Origin': SITE,
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  const o = req.headers.get('Origin') || '';
  cors = { ...cors, 'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : SITE };
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return reply({ error: 'method' }, 405);

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false },
  });

  // Who is asking? Only admins on the crew list can send invites.
  const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  const { data: caller } = await admin.auth.getUser(jwt);
  const callerEmail = caller?.user?.email?.toLowerCase();
  if (!callerEmail) return reply({ error: 'signin' }, 401);
  const { data: me } = await admin.from('members').select('role, display_name').eq('email', callerEmail).maybeSingle();
  if (!me || me.role !== 'admin') return reply({ error: 'admin' }, 403);

  const { email } = await req.json().catch(() => ({}));
  const to = String(email || '').trim().toLowerCase();
  const { data: member } = await admin.from('members').select('email, display_name').eq('email', to).maybeSingle();
  if (!member) return reply({ error: 'not_member' }, 404);

  const { data: s } = await admin.from('settings').select('mom, partner').eq('id', 1).maybeSingle();
  const parents = s?.mom ? (s.partner ? `${s.mom} & ${s.partner}` : s.mom) : 'the parents';

  const { error } = await admin.auth.admin.inviteUserByEmail(to, {
    redirectTo: SITE,
    data: { name: member.display_name || '', from: me.display_name || 'Someone', parents },
  });
  if (error) {
    // Already signed in before: no invite needed, they know the way in.
    if (/already been registered|already registered|exists/i.test(error.message)) return reply({ ok: false, reason: 'joined' });
    if (/rate limit/i.test(error.message)) return reply({ ok: false, reason: 'rate' });
    return reply({ ok: false, reason: 'send', message: error.message }, 500);
  }
  return reply({ ok: true });
});
