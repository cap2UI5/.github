// Run from the community checkout with clean sibling checkouts on main.
import {readFileSync,writeFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
const read=p=>readFileSync(p,"utf8");
const stable=JSON.parse(read("stable.json"));
const [file,mode]=process.argv.slice(2);
const next=file?JSON.parse(read(file)):stable;
const publish=mode==="--prs";
assert.ok(!mode||publish);
for(const value of [next.core,next.samples,next.runtime])assert.match(value,/^\d+\.\d+\.\d+$/);
assert.match(next.reference,/^[0-9a-f]{40}$/);
const repos={
  core:["plugin/package.json","agent/package.json","abap2js/package.json","abap2js/lib/project.js"],
  samples:["package.json","gallery/studio.js"],
  "samples-stack":["package.json"],
  docs:[
    ...["versions","roadmap","agents","ecosystem","getting-started","migration-from-abap2ui5",
      "project-structure","tools","typescript","vs-abap2ui5"].map(name=>"docs/guide/"+name+".md"),
    "docs/api/app-interface.md","docs/api/client.md","docs/examples/list.md",
    "docs/reference/deployment.md","docs/reference/protocol.md","docs/.vitepress/config.mjs",
    "scripts/reference.mjs",".github/workflows/check.yml",".github/workflows/deploy.yml"
  ],
  "cap2UI5.github.io":["index.html","status.html"],
  ".github":["stable.json","ROADMAP.md"]
};
const plan=[];
if(file)for(const [dir,paths] of Object.entries(repos)){
  const phase=process.env.RELEASE_PHASE;
  const group=["core","samples"].includes(dir)?dir:"channel";
  if(phase && phase!=="plan" && phase!==group)continue;
  const cwd="../"+dir;
  const run=(cmd,...args)=>execFileSync(cmd,args,{cwd,encoding:"utf8"}).trim();
  const changes=[];
  for(const path of paths){
    const src=read(cwd+"/"+path);
    let dst=src;
    for(const key of ["reference","runtime","samples","core"])
      dst=dst.replaceAll(stable[key],next[key]);
    if(path==="ROADMAP.md") dst=dst.replace("Version "+next.core+" adds","Version "+stable.core+" adds");
    if(path==="docs/guide/getting-started.md" && !src.includes("^"+next.core))
      dst=dst.replace("^"+next.core+"`","^"+stable.core+" || ^"+next.core+"`");
    if(path==="docs/guide/roadmap.md") dst=src.replace("Stable is plugin "+stable.core+" with samples "+stable.samples,"Stable is plugin "+next.core+" with samples "+next.samples);
    if(path==="package.json"&&dir==="samples"){
      const peer=JSON.parse(src).peerDependencies["@cap2ui5/cds-plugin"];
      const latest=JSON.parse(dst).peerDependencies["@cap2ui5/cds-plugin"];
      if(!peer.split(" || ").includes("^"+next.core))
        dst=dst.replace(JSON.stringify(latest),JSON.stringify(peer+" || ^"+next.core));
    }
    if(path.endsWith(".json"))JSON.parse(dst);
    if(dst!==src)changes.push([path,dst]);
  }
  if(dir==="cap2UI5.github.io" && phase==="channel" && process.env.CHANNEL_LOAD){
    changes.push(["load.json",process.env.CHANNEL_LOAD]);
  }
  if(!changes.length)continue;
  const version=dir==="samples"?next.samples:next.core;
  for(const path of dir==="core"?["plugin/CHANGELOG.md","agent/CHANGELOG.md","abap2js/CHANGELOG.md"]:dir==="samples"?["CHANGELOG.md"]:[]){
    const log=read(cwd+"/"+path);
    assert.ok(log.includes("## [Unreleased]")&&!log.includes("## ["+version+"]"));
    changes.push([path,log.replace("## [Unreleased]","## [Unreleased]\n\n## ["+version+"] - "+new Date().toISOString().slice(0,10))]);
  }
  const repo="cap2UI5/"+(dir==="core"?"cap2UI5":dir);
  console.log(repo,changes.map(([p])=>p));
  if(publish){
    assert.equal(run("git","status","--porcelain"),"",dir);
    assert.equal(run("git","branch","--show-current"),"main",dir);
    assert.equal(run("git","remote","get-url","origin").replace(/\.git$/,"").split(/github.com[:/]/).pop().toLowerCase(),repo.toLowerCase());
    assert.equal(run("git","rev-parse","HEAD"),run("git","ls-remote","origin","refs/heads/main").split("\t")[0]);
  }
  plan.push({repo,cwd,changes,run});
}
if(publish)for(const {repo,cwd,changes,run} of plan){
  const branch="release/"+next.core+"-samples-"+next.samples;
  const title="Prepare "+next.core+" with samples "+next.samples;
  run("git","switch","-c",branch);
  for(const [path,dst] of changes)writeFileSync(cwd+"/"+path,dst);
  if(changes.some(([p])=>p==="package.json") && run("git","ls-files","package-lock.json")){
    run("npm","install","--package-lock-only","--ignore-scripts","--no-audit","--no-fund");
    run("git","add","package-lock.json");
  }
  run("git","add","--",...changes.map(([p])=>p));
  run("git","diff","--cached","--check");
  run("git","commit","-m",title);
  run("git","push","origin",branch);
  console.log(run("gh","pr","create","--draft","--repo",repo,"--base","main","--head",branch,"--title",title,
    "--body","Review dependency ranges, changelogs, reference pins, upgrade instructions and CI before tagging. No publication in this step."));
}
if(!file){
  for(const path of ["core/plugin","core/agent","core/abap2js","samples"]){
    const pkg=JSON.parse(read("../"+path+"/package.json"));
    assert.equal(pkg.version,path==="samples"?stable.samples:stable.core,path);
  }
  for(const workflow of ["check","deploy"])
    assert.ok(read("../docs/.github/workflows/"+workflow+".yml").includes(stable.reference),workflow);
  assert.ok(read("../cap2UI5.github.io/index.html").includes("Stable "+stable.core));
  const quickstart=read("../docs/docs/guide/getting-started.md");
  for(const marker of ["@cap2ui5/cds-plugin@"+stable.core,"@cap2ui5/samples@"+stable.samples])
    assert.ok(quickstart.includes(marker),marker);
  const versions=read("../docs/docs/guide/versions.md");
  for(const marker of ["plugin "+stable.core,"samples "+stable.samples,stable.runtime])
    assert.ok(versions.includes(marker),marker);
  const npm=(spec,...fields)=>JSON.parse(execFileSync("npm",["view",spec,...fields,"--json"],{encoding:"utf8"}));
  for(const name of ["cds-plugin","agent","abap2js","samples"]){
    const pkg=npm("@cap2ui5/"+name);
    assert.equal(pkg.version,name==="samples"?stable.samples:stable.core);
    if(name==="cds-plugin")assert.equal(pkg.dependencies["@abap2ui5/node-runtime"],stable.runtime);
    else assert.ok([npm("@cap2ui5/cds-plugin@"+pkg.peerDependencies["@cap2ui5/cds-plugin"],"version")].flat().includes(stable.core));
    console.log(pkg.name,pkg.version,pkg.dist.attestations?.url||"Check provenance manually");
  }
}
