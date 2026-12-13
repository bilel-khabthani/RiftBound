// Public guest provisioning: creates a Supabase Auth user server-side and
// returns a session so the client can call the JWT-protected rift-run API.
const SB_URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')!;
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
function json(body: any, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
}
function randomPassword(): string {
  const buf = new Uint8Array(32);
  crypto.getRandomValues(buf);
  return Array.from(buf, (n) => n.toString(16).padStart(2, '0')).join('');
}
const RATE = new Map<string, number[]>();
function rateLimited(req: Request): boolean {
  const ip = (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const hits = (RATE.get(ip) || []).filter((t) => now - t < 3600000);
  if (hits.length >= 60) return true;
  hits.push(now);
  RATE.set(ip, hits);
  return false;
}
Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    if (rateLimited(req)) return json({ error: 'rate limited — try again later' }, 429);
    const email = 'guest-' + crypto.randomUUID() + '@riftbound.local';
    const password = randomPassword();
    const createRes = await fetch(SB_URL + '/auth/v1/admin/users', {
      method: 'POST',
      headers: { apikey: SERVICE_KEY, Authorization: 'Bearer ' + SERVICE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, email_confirm: true, user_metadata: { guest: true } }),
    });
    const created: any = await createRes.json();
    if (!createRes.ok || !created?.id) return json({ error: 'guest create failed', detail: created }, createRes.status >= 400 ? createRes.status : 500);
    const userId = created.id;
    const tokenRes = await fetch(SB_URL + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { apikey: ANON_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const session: any = await tokenRes.json();
    if (!tokenRes.ok || !session?.access_token) return json({ error: 'guest session failed', detail: session }, 500);
    const ins = await fetch(SB_URL + '/rest/v1/players', {
      method: 'POST',
      headers: { apikey: SERVICE_KEY, Authorization: 'Bearer ' + SERVICE_KEY, 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify({ id: userId, display_name: 'Recruit-' + userId.slice(0, 4).toUpperCase() }),
    });
    if (ins.ok) {
      await fetch(SB_URL + '/rest/v1/flame_balances', {
        method: 'POST',
        headers: { apikey: SERVICE_KEY, Authorization: 'Bearer ' + SERVICE_KEY, 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates,return=minimal' },
        body: JSON.stringify({ player_id: userId, balance: 0 }),
      });
    }
    return json({ access_token: session.access_token, refresh_token: session.refresh_token, expires_in: session.expires_in, user: { id: userId } });
  } catch (err: any) {
    return json({ error: String(err?.message || err) }, 500);
  }
});
