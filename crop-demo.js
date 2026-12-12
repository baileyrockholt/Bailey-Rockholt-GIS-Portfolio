/* Browser adaptation of the supplied Python prototype; no external services. */
(async()=>{
 const data=await fetch('assets/crop-demo-data.json').then(r=>{if(!r.ok)throw Error('Data unavailable');return r.json()});
 const byId=id=>document.getElementById(id), county=byId('demo-county'),region=byId('demo-region');
 for(const name of Object.keys(data.COUNTIES)){const o=document.createElement('option');o.textContent=name;county.append(o)}
 for(const name of [...new Set(Object.values(data.COUNTIES).map(x=>x[0])),'Other']){const o=document.createElement('option');o.textContent=name;region.append(o)}
 const fields=['demo-ph','demo-rain','demo-temp','demo-elev'],names=['Soil pH','Rainfall','Temperature','Elevation'],weights=[.30,.20,.35,.15];let results=[];
 const round=x=>Math.round((x+Number.EPSILON)*10)/10;
 function score(v,[lo,hi]){const d=Math.abs(v-(lo+hi)/2)/Math.max((hi-lo)/2,.01);return round(Math.max(0,Math.min(100,d<=1?100-18*d**1.4:82*Math.exp(-1.15*(d-1)))))}
 function render(){const vals=fields.map(id=>Number(byId(id).value));results=Object.entries(data.CROPS).map(([crop,c])=>{const factors=vals.map((v,i)=>score(v,c[i]));const total=round(factors.reduce((a,v,i)=>a+v*weights[i],0)*.88+(c[4].includes(region.value)?100:65)*.12);return {crop,total,factors,limit:names[factors.indexOf(Math.min(...factors))],water:c[5],notes:c[6]}}).sort((a,b)=>b.total-a.total||a.crop.localeCompare(b.crop));
 byId('demo-results').replaceChildren();for(const x of results.slice(0,5)){const tr=document.createElement('tr');for(const text of [x.crop,x.total.toFixed(1),x.limit,x.water]){const td=document.createElement('td');td.textContent=text;tr.append(td)}byId('demo-results').append(tr)}
 byId('demo-status').textContent='Compared 15 illustrative crop profiles with your current inputs.';
 const best=results[0];byId('demo-detail').replaceChildren();const title=document.createElement('h3');title.textContent=best.crop+': factor scores';const p=document.createElement('p');p.textContent=names.map((n,i)=>n+' '+best.factors[i].toFixed(1)+'/100').join(' · ');const note=document.createElement('p');note.textContent=best.notes;byId('demo-detail').append(title,p,note);
 }
 function preset(){const c=data.COUNTIES[county.value];region.value=c[0];[6.5,c[1],c[2],c[3]].forEach((v,i)=>byId(fields[i]).value=v);render()}
 county.value='Butte';county.addEventListener('change',preset);byId('crop-demo').addEventListener('submit',e=>{e.preventDefault();render()});
 byId('demo-export').addEventListener('click',()=>{if(!byId('crop-demo').reportValidity())return;render();const quote=x=>'"'+String(x).replaceAll('"','""')+'"';const rows=[['Crop','Score out of 100','Lowest factor','Water demand',...names],...results.map(x=>[x.crop,x.total,x.limit,x.water,...x.factors])];const csv='Illustrative prototype results; not planting advice\r\n'+rows.map(r=>r.map(quote).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='crop-prototype-results.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});preset();
})().catch(()=>{document.getElementById('demo-status').textContent='The demo data could not load. Please use the hosted preview or download the Python source.'});
