// Plan by default. Write only when an organization maintainer selects --apply.
import { execFileSync } from "node:child_process";
const owner="cap2UI5";
const title="cap2UI5 roadmap";
const tasks=[
  ["docs","0.12.0","Show a queue timeout in the troubleshooting guide","Add a local example of a rejected request, its 503 response and a safe retry decision. Run npm run check."],
  ["samples","0.12.0","Test the gallery filter with the keyboard","Select a category, open an example and return using only the keyboard. Add a Playwright regression test."],
  ["samples-stack","0.13.0","Document the denied approval path","Run the local approval workshop and document which actor receives a refusal. Include the test command."],
  ["cap2UI5","0.14.0","Add a diagnostic fixture for an unsupported ABAP loop","Use a small original class and assert the file and row of the diagnostic in abap2js.test.mjs."]
];
const gh=(...args)=>execFileSync("gh",args,{encoding:"utf8"}).trim();
const json=(...args)=>JSON.parse(gh(...args));
if(process.argv[2]!=="--apply"){
  console.table(tasks.map(([repo,milestone,issue])=>({repo,milestone,issue})));
}else{
  const projects=json("project","list","--owner",owner,"--format","json","--limit","100").projects;
  const project=projects.find(p=>p.title===title)||
    json("project","create","--owner",owner,"--title",title,"--format","json");
  if(!project.public)console.log("Review visibility before making the board public:",project.url);
  for(const [name,milestone,issue,body] of tasks){
    const repo=owner+"/"+name;
    const route="repos/"+repo+"/milestones";
    const milestones=json("api",route+"?state=all&per_page=100");
    if(!milestones.some(m=>m.title===milestone))gh("api",route,"-f","title="+milestone);
    const existing=json("issue","list","-R",repo,"--state","all","--limit","100","--json","title,url");
    const url=existing.find(i=>i.title===issue)?.url||
      gh("issue","create","-R",repo,"--title",issue,"--body",body,"--milestone",milestone,"--label","good first issue");
    gh("project","item-add",String(project.number),"--owner",owner,"--url",url);
    console.log(url);
  }
}
