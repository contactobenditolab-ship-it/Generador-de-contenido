// GET /api/bendito?tipo=posts|inspirations (auth)
// POST /api/bendito { accion, ... } (auth)
// App independiente del generador: solo dominio contenido.
const { requireAuth } = require('../lib/auth');
const { db } = require('../lib/bendito/comun');
const { atenderContenidoGet, atenderContenidoPost } = require('../lib/bendito/contenido');
async function handler(req,res){
 if(!(await requireAuth(req,res))) return;
 try{
  const supabase=db();
  if(req.method==='GET'){ await atenderContenidoGet(req,res,supabase); return; }
  if(req.method==='POST'){
   let body=req.body; if(typeof body==='string'){ try{body=JSON.parse(body)}catch{body={}} }
   if(await atenderContenidoPost(req,res,supabase,body||{})) return;
   return res.status(400).json({error:'Acción desconocida'});
  }
  res.setHeader('Allow','GET, POST'); return res.status(405).json({error:'Method not allowed'});
 }catch(e){ console.error('Error /api/bendito:',e.message); return res.status(500).json({error:e.message||'Error en el servidor'}); }
}
module.exports=handler;
module.exports.config={maxDuration:60};
