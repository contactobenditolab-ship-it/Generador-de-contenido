// lib/cron-secret.js — Los crons de vercel.json solo se aceptan con `Authorization: Bearer <CRON_SECRET>`,
// que Vercel manda solo si la variable CRON_SECRET existe en el proyecto. Sin la variable no se acepta
// ninguna llamada: antes se dejaba pasar todo y cualquiera podía lanzar los crons desde fuera.
const crypto = require('crypto');

function cronAutorizado(req) {
  const secreto = process.env.CRON_SECRET;
  const header = (req.headers && req.headers.authorization) || '';
  if (!secreto) return false;
  const a = Buffer.from(header);
  const b = Buffer.from('Bearer ' + secreto);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

module.exports = { cronAutorizado };
