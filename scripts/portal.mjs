import {readFileSync,writeFileSync} from "node:fs";
import assert from "node:assert/strict";
const sync=process.argv.includes("--write");
const read=p=>readFileSync(p,"utf8");
const home="../cap2UI5.github.io/",gallery="../samples/gallery/";
function check(file,text) {
  if(sync)writeFileSync(file,text);
  else assert.equal(read(file),text,"Portal drift: "+file);
}
for(const f of ["portal.css","portal.js"])check(gallery+f,read(home+f));
const nav=/<nav class="portal".*?<\/nav>/s;
const source=read(home+"index.html").match(nav)[0];
for(const file of ["index","lab","studio","migrate"]){
  const path=gallery+file+".html";
  assert.match(read(path),nav);
  const menu=source.replace(/<img [^>]+> /,"");
  const relative=["studio","index"].includes(file);
  check(path,read(path).replace(nav,relative?menu.replaceAll('href="/samples/','href="'):menu));
}
console.log("Portal assets and navigation match");
