import {execFileSync} from "node:child_process";
const repos = {
  cap2UI5:["Build SAPUI5 apps from your CAP backend with JavaScript, TypeScript and AI agents.","","typescript mcp abap2ui5"],
  samples:["Explore 76 SAPUI5 examples with ABAP originals, JavaScript and downloadable CAP projects.","samples/","playground javascript abap"],
  "samples-stack":["Run SAP integration demos with CAP, OData, RFC, workflow and human approvals.","#walkthrough","odata sap-btp workflow"],
  docs:["Guides, API reference and migration help for cap2UI5.","docs/","documentation vitepress"],
  "cap2UI5.github.io":["Try cap2UI5 in your browser and choose your first project.","","github-pages"],
  ".github":["Community resources, roadmap and contributor guides for cap2UI5.","","community"]
};
function api(route,payload,method="PATCH"){
  const args=payload?["-X",method,"--input","-"]:[];
  return JSON.parse(execFileSync("gh",["api",route,...args],{encoding:"utf8",input:JSON.stringify(payload)}));
}
for(const [repo,[description,path,topics]] of Object.entries(repos)){
  const meta={description,homepage:"https://cap2ui5.github.io/"+path};
  const names=["sapui5","sap-cap","cap2ui5",...topics.split(" ")];
  console.log(repo,meta,names);
  if(!process.argv.includes("--apply"))continue;
  const route="repos/cap2UI5/"+repo;
  const existing=api(route+"/topics").names;
  const merged=[...new Set([...existing,...names])];
  if(merged.length>20) throw Error("Review topics for "+repo);
  api(route,meta);
  api(route+"/topics",{names:merged},"PUT");
  const labels=api(route+"/labels?per_page=100");
  for(const [name,color] of [["good first issue","7057ff"],["help wanted","008672"]]){
    if(!labels.some(label=>label.name===name))api(route+"/labels",{name,color},"POST");
  }
}
