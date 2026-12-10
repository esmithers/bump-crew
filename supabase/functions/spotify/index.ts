// Keeps a private Spotify playlist in step with the Bump Crew soundtrack.
//   POST {action:'connect'}       admin only: returns the Spotify sign-in link for the playlist owner
//   GET  ?code=...&state=...       Spotify sends the owner back here; we save the connection and make the playlist
//   POST {action:'sync', items}    any crew member: adds songs that aren't in the playlist yet
// Needs function secrets SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET.
import { createClient } from 'npm:@supabase/supabase-js@2';

const SITE = 'https://babylax.app';
const ORIGINS = [SITE, 'https://babylax.pages.dev'];
const SELF = `${Deno.env.get('SUPABASE_URL')}/functions/v1/spotify`;
const ID = (Deno.env.get('SPOTIFY_CLIENT_ID') || '').trim(), SECRET = (Deno.env.get('SPOTIFY_CLIENT_SECRET') || '').trim();
let cors: Record<string, string> = {
  'Access-Control-Allow-Origin': SITE, 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, GET, OPTIONS' };
const reply = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const basic = () => 'Basic ' + btoa(`${ID}:${SECRET}`);

async function caller(req: Request) {
  const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  const { data } = await db.auth.getUser(jwt);
  const email = data?.user?.email?.toLowerCase();
  if (!email) return null;
  const { data: m } = await db.from('members').select('role').eq('email', email).maybeSingle();
  return m ? { email, admin: m.role === 'admin' } : null;
}

async function token(refresh: string) {
  const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { Authorization: basic(), 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refresh }) });
  const j = await r.json();
  if (j.refresh_token) await db.from('spotify_state').update({ refresh_token: j.refresh_token }).eq('id', 1);
  return j.access_token as string | undefined;
}

Deno.serve(async (req) => {
  const o = req.headers.get('Origin') || '';
  cors = { ...cors, 'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : SITE };
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const url = new URL(req.url);

  // Spotify sends the playlist owner back here after they agree.
  if (req.method === 'GET') {
    const code = url.searchParams.get('code'), state = url.searchParams.get('state');
    const back = (q: string) => Response.redirect(`${SITE}/?spotify=${q}#crew`, 302);
    if (!code || !state) { console.error('spotify callback without code', url.searchParams.get('error')); return back('cancelled'); }
    const { data: st } = await db.from('spotify_state').select('*').eq('id', 1).maybeSingle();
    if (!st || st.oauth_state !== state || Date.now() - Date.parse(st.oauth_state_at) > 15 * 60 * 1000) { console.error('spotify state mismatch'); return back('expired'); }
    const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { Authorization: basic(), 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: SELF }) });
    const j = await r.json();
    if (!j.refresh_token) { console.error('spotify token exchange failed', r.status, JSON.stringify(j)); return back('failed'); }
    let playlist = st.playlist_id;
    if (!playlist) {
      const p = await fetch('https://api.spotify.com/v1/me/playlists', { method: 'POST', headers: { Authorization: `Bearer ${j.access_token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Baby Lax Bump Crew', description: 'A song for every week, plus the crew’s picks.', public: false }) });
      const pj = await p.json();
      if (!pj.id) { console.error('spotify playlist create failed', p.status, JSON.stringify(pj)); return back('noplaylist'); }
      playlist = pj.id;
      await db.from('settings').update({ playlist_url: pj.external_urls?.spotify || `https://open.spotify.com/playlist/${pj.id}` }).eq('id', 1);
    }
    await db.from('spotify_state').update({ refresh_token: j.refresh_token, playlist_id: playlist, oauth_state: null }).eq('id', 1);
    return back('connected');
  }

  if (req.method !== 'POST') return reply({ error: 'method' }, 405);
  const who = await caller(req);
  if (!who) return reply({ error: 'signin' }, 401);
  const body = await req.json().catch(() => ({}));

  if (body.action === 'connect') {
    if (!who.admin) return reply({ error: 'admin' }, 403);
    if (!ID || !SECRET) return reply({ error: 'secrets' }, 500);
    const state = crypto.randomUUID();
    await db.from('spotify_state').upsert({ id: 1, oauth_state: state, oauth_state_at: new Date().toISOString() });
    const q = new URLSearchParams({ response_type: 'code', client_id: ID, scope: 'playlist-modify-private playlist-read-private', redirect_uri: SELF, state, show_dialog: 'true' });
    return reply({ url: `https://accounts.spotify.com/authorize?${q}` });
  }

  if (body.action === 'sync') {
    const { data: st } = await db.from('spotify_state').select('refresh_token, playlist_id').eq('id', 1).maybeSingle();
    if (!st?.refresh_token || !st.playlist_id) return reply({ ok: false, reason: 'not_connected' });
    const items: { t: string; a: string }[] = (Array.isArray(body.items) ? body.items : []).filter((x: any) => x && x.t && x.a).slice(0, 400);
    const key = (x: { t: string; a: string }) => `${x.t}|${x.a}`.toLowerCase().trim();
    const { data: done } = await db.from('spotify_synced').select('key, uri');
    const have = new Set((done || []).map((d: any) => d.key));
    // With the full soundtrack, songs that were removed or renamed come off the playlist too.
    // Guard: a half-loaded list must never wipe the playlist, so only small cleanups happen.
    const want = new Set(items.map(key));
    const stale = body.full ? (done || []).filter((d: any) => !want.has(d.key)) : [];
    const cleanup = stale.length > 0 && stale.length <= Math.max(3, Math.floor((done || []).length / 5));
    const todo = items.filter(x => !have.has(key(x))).slice(0, 25);
    if (!todo.length && !cleanup) return reply({ ok: true, added: 0 });
    const at = await token(st.refresh_token);
    if (!at) return reply({ ok: false, reason: 'token' }, 500);
    let removed = 0;
    if (cleanup) {
      const keepUris = new Set((done || []).filter((d: any) => want.has(d.key)).map((d: any) => d.uri));
      const drop = [...new Set(stale.map((d: any) => d.uri).filter((u: string) => u && !keepUris.has(u)))];
      if (drop.length) {
        const del = await fetch(`https://api.spotify.com/v1/playlists/${st.playlist_id}/items`, { method: 'DELETE', headers: { Authorization: `Bearer ${at}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ items: drop.map(uri => ({ uri })) }) });
        if (!del.ok) console.error('spotify remove failed', del.status, await del.text());
        else removed = drop.length;
      }
      if (!drop.length || removed) await db.from('spotify_synced').delete().in('key', stale.map((d: any) => d.key));
    }
    if (!todo.length) return reply({ ok: true, added: 0, removed });
    const uris: string[] = [], rows: { key: string; uri: string | null }[] = [];
    for (const x of todo) {
      const artist = x.a.split(/,|&| feat\.? /i)[0].trim();
      const q = `track:${x.t.replace(/"/g, '')} artist:${artist.replace(/"/g, '')}`;
      const r = await fetch(`https://api.spotify.com/v1/search?type=track&limit=1&q=${encodeURIComponent(q)}`, { headers: { Authorization: `Bearer ${at}` } });
      const j = await r.json().catch(() => ({}));
      const uri = j?.tracks?.items?.[0]?.uri || null;
      if (uri) uris.push(uri);
      rows.push({ key: key(x), uri });
    }
    if (uris.length) {
      const add = await fetch(`https://api.spotify.com/v1/playlists/${st.playlist_id}/items`, { method: 'POST', headers: { Authorization: `Bearer ${at}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ uris }) });
      if (!add.ok) return reply({ ok: false, reason: 'add', status: add.status, message: await add.text() }, 500);
    }
    await db.from('spotify_synced').upsert(rows);
    return reply({ ok: true, added: uris.length, removed, missing: rows.filter(r => !r.uri).length, more: items.filter(x => !have.has(key(x))).length > todo.length });
  }

  return reply({ error: 'action' }, 400);
});
