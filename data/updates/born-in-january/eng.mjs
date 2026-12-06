import fs from "node:fs";
const dir="/Users/ozgunozsoy/futbol-pano/data/highlightly-cache/football-data/";
const seen=new Map();
for(const f of fs.readdirSync(dir)){if(f.includes("WC")||f.includes("_CL_"))continue;const d=JSON.parse(fs.readFileSync(dir+f));const lg=f.split("_")[1];
for(const t of d.teams)for(const p of t.squad??[]){if(p.dateOfBirth)seen.set(p.id,{dob:p.dateOfBirth,lg,nat:p.nationality});}}
const club=[...seen.values()];
// school-year quarters: Sep-Nov, Dec-Feb, Mar-May, Jun-Aug
function sy(ds){const mon=Array(12).fill(0);for(const d of ds)mon[+d.slice(5,7)-1]++;const g=[[8,9,10],[11,0,1],[2,3,4],[5,6,7]].map(a=>a.reduce((s,i)=>s+mon[i],0));const cal=[0,1,2,3].map(i=>mon.slice(i*3,i*3+3).reduce((a,b)=>a+b,0));const n=ds.length,e=n/4;
return{n,mon,schoolQ_SepNov_DecFeb_MarMay_JunAug:g,schoolPct:g.map(x=>+(100*x/n).toFixed(1)),schoolRatio:+(g[0]/g[3]).toFixed(2),schoolChi:+g.reduce((a,o)=>a+(o-e)**2/e,0).toFixed(1),calPct:cal.map(x=>+(100*x/n).toFixed(1)),calRatio:+(cal[0]/cal[3]).toFixed(2),calChi:+cal.reduce((a,o)=>a+(o-e)**2/e,0).toFixed(1)};}
const eng=club.filter(x=>x.nat==="England");console.log("English nationals, all 10 leagues",JSON.stringify(sy(eng.map(x=>x.dob))));
const engPLELC=club.filter(x=>x.nat==="England"&&["PL","ELC"].includes(x.lg));console.log("English in PL+ELC",JSON.stringify(sy(engPLELC.map(x=>x.dob))));
const nonEngPL=club.filter(x=>x.nat!=="England"&&["PL","ELC"].includes(x.lg));console.log("non-English in PL+ELC",JSON.stringify(sy(nonEngPL.map(x=>x.dob))));
const nonEng=club.filter(x=>!["England","Scotland","Wales","Northern Ireland","Republic of Ireland","Ireland"].includes(x.nat));console.log("non-UK/IE all leagues",JSON.stringify(sy(nonEng.map(x=>x.dob))));
const young=eng.filter(x=>x.dob>="2003");console.log("English born 2003+",JSON.stringify(sy(young.map(x=>x.dob))));
// WC England squad
const wc=JSON.parse(fs.readFileSync(dir+"competitions_WC_teams_season_2026.json"));const e=wc.teams.find(t=>t.name==="England");console.log("WC England",JSON.stringify(sy(e.squad.map(p=>p.dateOfBirth))));
console.log("nat counts",Object.entries(club.reduce((a,x)=>(a[x.nat]=(a[x.nat]||0)+1,a),{})).sort((a,b)=>b[1]-a[1]).slice(0,12));
