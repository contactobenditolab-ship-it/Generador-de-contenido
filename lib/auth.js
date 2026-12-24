// lib/auth.js — Acceso a las funciones del generador con la misma sesión que la app de leads:
// el navegador manda el access token de Supabase Auth y aquí se comprueba que es de la cuenta
// propietaria (el mismo email que exige el RLS de leads_bendito_docs).
const { createClient } = require('@supabase/supabase-js');

const PROPIETARIA = (process.env.OWNER_EMAIL || 'contacto.benditolab@gmail.com').toLowerCase();

let cachedClient = null;
function db() {
  if (cachedClient) return cachedClient;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY no configuradas');
  cachedClient = createClient(url, key, { auth: { persistSession: false } });
  return cachedClient;
}

// Devuelve el usuario si el token es de la cuenta propietaria; si no, null.
async function verify(token) {
  if (!token || typeof token !== 'string') return null;
  try {
    const { data, error } = await db().auth.getUser(token);
    const email = data && data.user && data.user.email;
    if (error || !email || email.toLowerCase() !== PROPIETARIA) return null;
    return data.user;
  } catch {
    return null;
  }
}

// Devuelve el usuario si la petición trae un Bearer token válido; si no,
// responde 401 y devuelve null (el handler debe `return` inmediatamente).
// Si faltan las variables de Supabase no se puede comprobar la sesión: eso es un fallo de
// configuración (500 con los nombres), no una sesión mala. Con 401 la página mandaría a la entrada.
function faltanVariables() {
  return ['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY'].filter((k) => !process.env[k]);
}

async function requireAuth(req, res) {
  const faltan = faltanVariables();
  if (faltan.length) {
    res.status(500).json({ error: 'Faltan variables de entorno en Vercel: ' + faltan.join(', ') });
    return null;
  }
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  const user = await verify(token);
  if (!user) {
    res.status(401).json({ error: 'No autorizado' });
    return null;
  }
  return user;
}

module.exports = { verify, requireAuth };
