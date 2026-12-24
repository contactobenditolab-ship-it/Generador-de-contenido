// Cliente Supabase compartido por los dominios de /api/bendito (lib/bendito/*).
const { createClient } = require('@supabase/supabase-js');


const MAX_BYTES = 4 * 1024 * 1024; // deja margen bajo el límite de 4.5MB de body de Vercel
const EXT_BY_MIME = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };
const CUENTAS = ['bendito_lab', 'dilobonito'];
const BUCKET_IMAGENES = 'generador-imagenes';

let cachedClient = null;
function db() {
  if (cachedClient) return cachedClient;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY no configuradas');
  cachedClient = createClient(url, key, { auth: { persistSession: false } });
  return cachedClient;
}

module.exports = { db, MAX_BYTES, EXT_BY_MIME, CUENTAS, BUCKET_IMAGENES };
