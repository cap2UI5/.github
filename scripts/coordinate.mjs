// Run from .github. Separate drafting from tagging reviewed main commits.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const [core, phase="plan", override] = process.argv.slice(2);
const read=file=>JSON.parse(readFileSync(file,"utf8"));
const stable=read("stable.json");
const valid=/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
assert.match(core||"",valid);
if(phase==="finish"){
  assert.equal(core,stable.core);
  if(override)assert.equal(override,stable.samples);
  const args={stdio:"inherit",env:{...process.env,GH_TOKEN:""}};
  for(const name of ["release","portal","smoke"])execFileSync(process.execPath,["scripts/"+name+".mjs"],args);
  const repo="cap2UI5/cap2UI5";
  const run=JSON.parse(execFileSync("gh",["run","list","-R",repo,"--workflow","release.yml",
    "--commit",stable.reference,"--event","push","--json","databaseId,headBranch,conclusion"])).find(r=>r.headBranch==="v"+core);
  assert.ok(run,"No release workflow for the stable commit and tag");
  const target=["-R",repo,String(run.databaseId)];
  if(run.conclusion==="failure"){
    const {jobs}=JSON.parse(execFileSync("gh",["run","view",...target,"--json","jobs"]));
    const failed=jobs.filter(j=>j.conclusion==="failure");
    assert.ok(failed.length===1 && failed[0].name==="verify-published / compare",
      "Only the cross-repository comparison may be retried");
    execFileSync("gh",["run","rerun",...target,"--failed"],{stdio:"inherit"});
    execFileSync("gh",["run","watch",...target,"--exit-status"],{stdio:"inherit"});
  }else assert.equal(run.conclusion,"success");
  process.exit(0);
}
assert.ok(core.localeCompare(stable.core,"en",{numeric:true})>0,"Use a newer core version");
assert.ok(["plan","core","tag-core","samples","tag-samples","channel"].includes(phase));
const samples=override||stable.samples.replace(/\d+$/,patch=>String(Number(patch)+1));
assert.match(samples,valid);
assert.ok(samples.localeCompare(stable.samples,"en",{numeric:true})>0);
const run=(cmd,...args)=>execFileSync(cmd,args,{encoding:"utf8"}).trim();
const reference=run("git","-C","../core","rev-parse","HEAD");
const runtime=read("../core/plugin/package.json").dependencies["@abap2ui5/node-runtime"];
const proposed={core,samples,reference,runtime};
console.log(phase,proposed);
const dir=mkdtempSync(join(tmpdir(),"channel-"));
const file=join(dir,"next.json");
writeFileSync(file,JSON.stringify(proposed));
const registry=(name,version)=>{
  const pkg=JSON.parse(run("npm","view","@cap2ui5/"+name+"@"+version,"--json"));
  assert.equal(pkg.version,version);
  assert.equal(run("npm","view","@cap2ui5/"+name,"version"),version);
  assert.ok(pkg.dist.integrity);
  if(!pkg.dist.attestations?.url)throw Error("Verify Trusted Publishing and provenance for "+name);
  if(name==="cds-plugin")assert.equal(pkg.dependencies["@abap2ui5/node-runtime"],runtime);
  else {
    const range=pkg.peerDependencies["@cap2ui5/cds-plugin"];
    assert.ok([JSON.parse(run("npm","view","@cap2ui5/cds-plugin@"+range,"version","--json"))].flat().includes(core));
  }
};
if(["samples","tag-samples","channel"].includes(phase)){
  for(const name of ["cds-plugin","agent","abap2js"]) registry(name,core);
  assert.equal(run("gh","api","repos/cap2UI5/cap2UI5/git/ref/tags/v"+core,"--jq",".object.sha"),reference);
}
if(phase==="channel"){
  registry("samples",samples);
  const runs=JSON.parse(run("gh","api","repos/cap2UI5/cap2UI5/actions/workflows/ci.yml/runs?event=push&head_sha="+reference));
  const ci=runs.workflow_runs[0];
  assert.equal(ci.conclusion,"success");
  assert.equal(ci.head_sha,reference);
  run("gh","run","download",String(ci.id),"--repo","cap2UI5/cap2UI5","--name","postgres-load","--dir",dir);
  const rows=readFileSync(join(dir,"load.ndjson"),"utf8").trim().split("\n").map(line=>JSON.parse(line));
  const report={run:ci.id,sha:reference,rows};
  execFileSync(process.execPath,["--input-type=module","-e",
    'import {parseLoad} from "./load-report.mjs"; parseLoad(JSON.parse(process.argv[1]))',JSON.stringify(report)],
    {cwd:"../cap2UI5.github.io",env:{...process.env,GH_TOKEN:""}});

  process.env.CHANNEL_LOAD=JSON.stringify(report,null,2)+"\n";
  assert.equal(read("../samples/package.json").version,samples);
  execFileSync(process.execPath,["scripts/consumer-test.mjs","--published"],{cwd:"../core",stdio:"inherit",env:{...process.env,GH_TOKEN:""}});
}
if(phase.startsWith("tag-")){
  const isCore=phase==="tag-core", version=isCore?core:samples;
  const dir=isCore?"../core":"../samples";
  for(const item of isCore?["plugin/","agent/","abap2js/"]:[""])
    assert.equal(read(dir+"/"+item+"package.json").version,version);
  const repo="repos/cap2UI5/"+(isCore?"cap2UI5":"samples");
  const sha=run("git","-C",dir,"rev-parse","HEAD");
  assert.equal(run("gh","api",repo+"/commits/main","--jq",".sha"),sha);
  const checks=JSON.parse(run("gh","api",repo+"/commits/"+sha+"/check-runs?per_page=100"));
  assert.ok(checks.total_count===checks.check_runs.length && checks.total_count>0);
  assert.ok(checks.check_runs.every(c=>c.conclusion==="success"),"Checks pending or failed");
  const ci=JSON.parse(run("gh","api",repo+"/actions/workflows/"+(isCore?"ci.yml":"test.yml")+"/runs?event=push&head_sha="+sha));
  assert.equal(ci.workflow_runs[0]?.conclusion,"success","Require green main CI");
  console.log(run("gh","api",repo+"/git/refs","-f","ref=refs/tags/v"+version,"-f","sha="+sha));
}else{
  execFileSync(process.execPath,["scripts/release.mjs",file,...(phase==="plan"?[]:["--prs"])],{
    stdio:"inherit",env:{...process.env,RELEASE_PHASE:phase}
  });
}
