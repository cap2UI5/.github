import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const {core,samples,runtime}=JSON.parse(readFileSync(new URL("../stable.json",import.meta.url)));
const base=process.argv[2]||"https://cap2ui5.github.io/";
async function get(path) {
  const r=await fetch(new URL(path,base),{signal:AbortSignal.timeout(20000)});
  assert.equal(r.status,200,path);
  return r.text();
}
for(const [path,markers] of [
  ["",["Stable "+core,"/samples/lab.html"]],
  ["status.html",["Samples "+samples,"Runtime "+runtime]],
  ["docs/guide/versions",["plugin "+core,"samples "+samples]],
  ["samples/",["lab.html"]],["samples/lab.html",["starter"]],
  ["samples/migrate.html",["coverage.json"]]
]){
  const body=await get(path);
  for(const marker of markers)assert.ok(body.includes(marker),path+" needs "+marker);
}
const {results}=JSON.parse(await get("samples/coverage.json"));
assert.ok(results.length>=145);
for(const {id,status} of results){
  if(status==="remaining")continue;
  const {ts,js,abap}=JSON.parse(await get("samples/"+id+".json"));
  assert.ok(ts&&js&&abap,id);
}
console.log("Public pages and catalog verified",base);
