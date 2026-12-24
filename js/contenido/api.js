// js/contenido/api.js — Cliente para /api/bendito con sesión Supabase propia de esta app.
// Necesita supabase-js cargado antes (window.supabase).
(function (global) {
  const SB_URL = 'https://xzhmqevwjbvgfzerjmgx.supabase.co';
  const SB_KEY = 'sb_publishable_zKOIchVDjRWgDkiJQVleqg_fNMD5Nlo';
  const sb = global.supabase ? global.supabase.createClient(SB_URL, SB_KEY) : null;

  // Access token de la sesión actual (supabase-js lo renueva solo), o null si no hay sesión
  async function getToken() {
    if (!sb) return null;
    const { data } = await sb.auth.getSession();
    return data && data.session ? data.session.access_token : null;
  }

  function irAlLogin() {
    var app=document.getElementById('app'); if(app) app.style.display='none';
    var login=document.getElementById('login'); if(login) login.style.display='block';
  }
  async function entrar(email,password){
    if(!sb) throw new Error('Supabase no cargado');
    var r=await sb.auth.signInWithPassword({email:email,password:password});
    if(r.error) throw r.error;
    return r.data.session;
  }

  async function authHeaders(extra) {
    const headers = Object.assign({ 'Content-Type': 'application/json' }, extra || {});
    const token = await getToken();
    if (token) headers.Authorization = 'Bearer ' + token;
    return headers;
  }

  async function leer(r) {
    if (r.status === 401) { irAlLogin(); throw new Error('Sesión caducada'); }
    const d = await r.json();
    if (d.error) throw new Error(d.error);
    return d;
  }

  async function benditoGet(tipo) {
    return leer(await fetch('/api/bendito?tipo=' + encodeURIComponent(tipo), { headers: await authHeaders() }));
  }

  async function benditoPost(body) {
    return leer(await fetch('/api/bendito', { method: 'POST', headers: await authHeaders(), body: JSON.stringify(body) }));
  }

  // Conectar Pinterest: pide la URL de permiso con la sesión y navega a ella
  async function conectarPinterest() {
    const d = await leer(await fetch('/api/auth/pinterest/iniciar', { method: 'POST', headers: await authHeaders() }));
    global.location.href = d.url;
  }

  // Solo este navegador: sin scope, Supabase cierra la sesión en todas las apps y dispositivos
  // Una campaña de leads (leads_bendito_docs, collection 'campanas'); el RLS deja leerla con esta sesión
  async function leerCampana(id) {
    if (!sb || !id) return null;
    const { data, error } = await sb.from('leads_bendito_docs').select('data').eq('collection', 'campanas').eq('id', id).maybeSingle();
    if (error) throw new Error(error.message);
    return data ? data.data : null;
  }

  async function salir() {
    if (sb) await sb.auth.signOut({ scope: 'local' });
    irAlLogin();
  }

  global.BL_API = {
    getToken,
    authHeaders,
    benditoGet,
    benditoPost,
    conectarPinterest,
    leerCampana,
    irAlLogin,
    entrar,
    salir,
  };
})(window);
