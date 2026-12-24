import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
const leer=p=>readFileSync(new URL(p,import.meta.url),"utf8");
test("app independiente con login propio y campaña",()=>{const h=leer("../index.html");assert.match(h,/id="login-form"/);assert.match(h,/js\/contenido\/generador\.js/);const api=leer("../js/contenido/api.js");assert.match(api,/signInWithPassword/);assert.match(api,/collection', 'campanas'/);assert.doesNotMatch(api,/leads_bendito_leads/);});
test("api solo contenido",()=>{const api=leer("../api/bendito.js");assert.match(api,/atenderContenidoGet/);assert.doesNotMatch(api,/atenderLeads|atenderCitas|atenderAgente/);});
test("rutas compatibles",()=>{const v=JSON.parse(leer("../vercel.json"));const r=Object.fromEntries(v.rewrites.map(x=>[x.source,x.destination]));assert.equal(r["/contenido"],"/index.html");assert.equal(r["/contenido.html"],"/index.html");assert.ok(existsSync(new URL("../api/cron/pinterest-sync.js",import.meta.url)));});
