import fs from "node:fs";
const dir="/Users/ozgunozsoy/futbol-pano/data/highlightly-cache/football-data/";
const conf={UEFA:"Germany Spain Portugal England France Switzerland Sweden Czechia Croatia Turkey Belgium Austria Bosnia-Herzegovina Netherlands Norway Scotland",
CONMEBOL:"Uruguay Paraguay Argentina Brazil Ecuador Colombia",CONCACAF:"Mexico|United States|Canada|Haiti|Panama|Curaçao",
CAF:"Ghana|South Africa|Algeria|Tunisia|Senegal|Morocco|Egypt|Cape Verde Islands|Congo DR|Ivory Coast",
AFC:"Japan|South Korea|Australia|Saudi Arabia|Iran|Qatar|Jordan|Iraq|Uzbekistan",OFC:"New Zealand"};
const confOf={};for(const[c,s]of Object.entries(conf))for(const n of s.split(s.includes("|")?"|":" "))confOf[n]=c;
const q=m=>Math.floor((m-1)/3);
function stats(dobs){const mon=Array(12).fill(0);for(const d of dobs)mon[+d.slice(5,7)-1]++;const n=dobs.length;const Q=[0,1,2,3].map(i=>mon.slice(i*3,i*3+3).reduce((a,b)=>a+b,0));
const e=n/4;const chi=Q.reduce((a,o)=>a+(o-e)**2/e,0);return{n,mon,Q,Qpct:Q.map(x=>+(100*x/n).toFixed(1)),ratio:+(Q[0]/Q[3]).toFixed(2),chi:+chi.toFixed(1),jan1:dobs.filter(d=>d.slice(5)=="01-01").length};}
const wc=JSON.parse(fs.readFileSync(dir+"competitions_WC_teams_season_2026.json"));
const all=[],by={};const missing=[];
for(const t of wc.teams){const c=confOf[t.name];if(!c)missing.push(t.name);for(const p of t.squad){if(!p.dateOfBirth)continue;all.push(p.dateOfBirth);(by[c]??=[]).push(p.dateOfBirth);}}
console.log("missing conf",missing);
console.log("WC all",JSON.stringify(stats(all)));
for(const[c,v]of Object.entries(by))console.log(c,JSON.stringify(stats(v)));
// age split WC
const young=all.filter(d=>d>="2003-01-01"),old=all.filter(d=>d<"1996-01-01");
console.log("WC born 2003+",JSON.stringify(stats(young)));console.log("WC born <1996",JSON.stringify(stats(old)));
// clubs
const seen=new Map();
for(const f of fs.readdirSync(dir)){if(f.includes("WC")||f.includes("_CL_"))continue;const d=JSON.parse(fs.readFileSync(dir+f));const lg=f.split("_")[1];const ds=[];
for(const t of d.teams)for(const p of t.squad??[]){if(!p.dateOfBirth)continue;ds.push(p.dateOfBirth);seen.set(p.id,{dob:p.dateOfBirth,lg,nat:p.nationality,pos:p.position});}
console.log(lg,JSON.stringify(stats(ds)));}
const club=[...seen.values()];console.log("CLUBS unique",JSON.stringify(stats(club.map(x=>x.dob))));
for(const[lab,lo,hi]of[["born 2005+","2005","2100"],["born 2000-04","2000","2005"],["born 1995-99","1995","2000"],["born <1995","1900","1995"]]){console.log(lab,JSON.stringify(stats(club.filter(x=>x.dob>=lo&&x.dob<hi).map(x=>x.dob))));}
for(const pos of["Goalkeeper","Defence","Midfield","Offence"]){const s=club.filter(x=>(x.pos||"").includes(pos)||(pos=="Defence"&&/Back|Defen/.test(x.pos||""))||(pos=="Midfield"&&/Midfield/.test(x.pos||""))||(pos=="Offence"&&/Forward|Winger|Offence/.test(x.pos||"")));console.log(pos,JSON.stringify(stats(s.map(x=>x.dob))));}
console.log("positions",[...new Set(club.map(x=>x.pos))].join("|"));
