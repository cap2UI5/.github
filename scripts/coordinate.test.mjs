import {test} from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFileSync} from "node:fs";
const stable=JSON.parse(readFileSync("stable.json"));
const plan=(...args)=>spawnSync(process.execPath,["scripts/coordinate.mjs",...args],{encoding:"utf8"});
test("plan proposes a new patch and rejects bad versions or unknown phases",()=>{
  const next=stable.core.replace(/\d+$/,v=>String(+v+1));
  const result=plan(next);
  assert.equal(result.status,0,result.stderr);
  assert.ok(result.stdout.includes(stable.samples.replace(/\d+$/,v=>String(+v+1))));
  for(const name of ["cap2UI5","samples","samples-stack","docs","cap2UI5.github.io",".github"])assert.ok(result.stdout.includes("cap2UI5/"+name+" "));
  for(const args of [[stable.core],["1.2.3;exit"],[next,"publish"],[next,"plan",stable.samples]])assert.notEqual(plan(...args).status,0);
});
