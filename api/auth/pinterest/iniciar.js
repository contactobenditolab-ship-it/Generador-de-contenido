// POST /api/auth/pinterest/iniciar (con la sesión de Supabase en Authorization)
// → { url } de Pinterest para pedir permiso. La página navega a esa URL; así el
// token de sesión nunca va en una dirección (historial, logs).
const { requireAuth } = require('../../../lib/auth');
const { getAuthUrl } = require('../../../lib/pinterest');
const crypto = require('crypto');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!(await requireAuth(req, res))) return;

  try {
    const state = crypto.randomBytes(16).toString('hex');
    // El state va en una cookie de corta duración para comprobarlo en el
    // callback y evitar CSRF — más simple que una tabla.
    res.setHeader('Set-Cookie', 'pinterest_state=' + state + '; Max-Age=600; Path=/; HttpOnly; Secure; SameSite=Lax');
    return res.status(200).json({ url: getAuthUrl(state) });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
