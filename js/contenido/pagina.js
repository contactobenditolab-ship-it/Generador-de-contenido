// Arranque de la página del generador de contenido (Fase 3).
// Sesión Supabase propia: sin sesión se muestra el login de esta app.
// Se espera a DOMContentLoaded para que generador.js ya haya enganchado sus botones.
document.addEventListener('DOMContentLoaded', async function () {
  var token = await BL_API.getToken();
  if (!token) { BL_API.irAlLogin(); return; }
  document.getElementById('app').style.display = 'block';
  window.Generador.start();
  // Desde una campaña de leads: /contenido?campana=<id>
  // (contenido.html?campana=<id> sigue valiendo: es la misma página.)
  var campanaId = new URLSearchParams(location.search).get('campana');
  if (campanaId) {
    try {
      var c = await BL_API.leerCampana(campanaId);
      if (c) window.Generador.usarCampana(campanaId, c);
    } catch (e) { console.error('No se ha podido leer la campaña:', e.message); }
  }
});
var loginForm=document.getElementById('login-form');
if(loginForm) loginForm.addEventListener('submit',async function(e){e.preventDefault();var st=document.getElementById('login-status');st.textContent='Entrando…';try{await BL_API.entrar(document.getElementById('login-email').value.trim(),document.getElementById('login-password').value);location.reload();}catch(err){st.textContent='No se ha podido entrar: '+err.message;}});
document.getElementById('salir').addEventListener('click', function () { BL_API.salir(); });
