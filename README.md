# Generador de contenido · Bendito Lab

App independiente sincronizada con la versión actual que vivía en Leads Bendito. Mantiene posts, inspiraciones, logos, carpetas, Pinterest, IA, PDF, calendario y `?campana=<id>` leyendo la campaña de Leads por RLS.

Login propio con Supabase Auth; el servidor solo acepta la cuenta propietaria (`OWNER_EMAIL`, con valor por defecto en código). No se guardan contraseñas en el repo.

Variables en Vercel (solo nombres): `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_AI_API_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`. Opcionales según función: `OWNER_EMAIL`, `PINTEREST_CLIENT_ID`, `PINTEREST_CLIENT_SECRET`, `PINTEREST_REDIRECT_URI`, `CRON_SECRET` para el cron diario de Pinterest.

— Sergio, Bendito Lab
