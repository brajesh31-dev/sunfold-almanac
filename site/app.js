import {validate,daylight,solarAltitude,session,planFor,addPlan,filteredPlans,signedLat,hourLabel,MAX_PLANS} from './model.js';
const $=id=>document.getElementById(id), ns='http://www.w3.org/2000/svg';
let bands=[],plans=[],previous=null,ready=false;
const activities={'shadow-sketch':'Sketch a model shadow','leaf-sketch':'Draw a seasonal leaf diagram','sky-notes':'Compare model sky height'};
const num=id=>Number($(id).value), band=id=>bands.find(b=>b.id===$(id).value);
const hours=n=>n.toFixed(2)+' h',angle=n=>n.toFixed(1)+'°';
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function svg(tag,attrs,text){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;return n;}
function fillSelect(select,defaultId){select.replaceChildren(...bands.map(b=>{const o=el('option',signedLat(b.latitude)+' · '+b.label);o.value=b.id;return o;}));select.value=defaultId;}
function strip(d,hour,lesson){
 const root=svg('svg',{viewBox:'0 0 360 72',role:'img','aria-label':d.state+'; '+hours(d.hours)+' daylight, cursor '+hourLabel(hour)+(lesson?', '+lesson.status:'')});
 const x=h=>16+h/24*328;
 root.append(svg('rect',{x:16,y:18,width:328,height:25,rx:3,fill:'#4e665f'}));
 if(d.hours>0)root.append(svg('rect',{x:x(d.start),y:18,width:x(d.end)-x(d.start),height:25,fill:'#e8b654'}));
 if(lesson)root.append(svg('rect',{x:x(lesson.start),y:12,width:x(lesson.end)-x(lesson.start),height:37,fill:'none',stroke:'#743e2b','stroke-width':3}));
 root.append(svg('line',{x1:x(hour),x2:x(hour),y1:10,y2:50,stroke:'#372a20','stroke-width':2.5}));
 for(const h of [0,6,12,18,24])root.append(svg('text',{x:x(h),y:65,'text-anchor':h===0?'start':h===24?'end':'middle',fill:'#584931','font-size':11},hourLabel(h)));
 return root;
}
function bandCard(b,day,hour,label){
 const d=daylight(b.latitude,day),card=el('div',undefined,'band-card'),top=el('div',undefined,'band-top'),title=el('span',label+' · '+signedLat(b.latitude)),amount=el('strong',hours(d.hours));
 top.append(title,amount);card.append(top,strip(d,hour),el('p',d.state+' · noon height '+angle(d.noonAltitude)+' · cursor height '+angle(solarAltitude(b.latitude,day,hour)),'small'));return card;
}
function renderLesson(){
 if(!ready)return;
 const start=num('start'),max=Math.min(6,24-start);$('duration').max=String(max);if(num('duration')>max)$('duration').value=String(max);
 const d=daylight(band('lesson-band').latitude,num('day')),s=session(band('lesson-band').latitude,num('day'),start,num('duration'));
 $('start-value').textContent=hourLabel(start);$('duration-value').textContent=hours(s.duration);
 const title=el('strong',s.status),p=el('p',hourLabel(s.start)+'–'+hourLabel(s.end)+' local solar hour · '+hours(s.lit)+' geometric daylight / '+hours(s.dark)+' darkness');
 $('lesson-result').replaceChildren(title,p,strip(d,12,s));
 $('save').disabled=plans.length>=MAX_PLANS;
}
function render(){
 if(!ready)return;const day=num('day'),a=band('band-a'),b=band('band-b'),hour=num('hour'),da=daylight(a.latitude,day),db=daylight(b.latitude,day);
 $('day-value').textContent='Day '+day;$('day').setAttribute('aria-valuetext','Model day '+day);
 $('hour-value').textContent=hourLabel(hour);$('hour').setAttribute('aria-valuetext',hourLabel(hour)+' local solar hour');
 $('wheel-pointer').setAttribute('transform','rotate('+(360*day/365)+' 180 180)');
 $('wheel').setAttribute('aria-label','Idealized seasonal cycle wheel, day '+day);
 $('declination').textContent=angle(da.declination);
 $('band-readouts').replaceChildren(bandCard(a,day,hour,'A'),bandCard(b,day,hour,'B'));
 const diff=Math.abs(da.hours-db.hours);
 $('contrast').textContent=diff<1e-9?'Both bands have the same modeled daylight duration.':(da.hours>db.hours?'Band A':'Band B')+' has '+hours(diff)+' more geometric daylight.';
 $('phase-table').replaceChildren(...[0,91,183,274].map(phase=>{const tr=el('tr'),x=daylight(a.latitude,phase),y=daylight(b.latitude,phase);tr.append(el('th','Day '+phase),el('td',hours(x.hours)+' / '+angle(x.noonAltitude)),el('td',hours(y.hours)+' / '+angle(y.noonAltitude)));tr.firstChild.scope='row';return tr;}));
 renderLesson();
}
function notebook(){
 const visible=filteredPlans(plans,$('filter').value);
 $('note-status').textContent=plans.length+' of '+MAX_PLANS+' scenarios saved · '+visible.length+' visible';
 $('notebook-empty').hidden=visible.length>0;
 $('notebook-empty').textContent=plans.length?'No saved scenarios match this filter. Choose All scenarios.':'Start with an observation window in the workshop.';
 $('plans').replaceChildren(...visible.map(p=>{const card=el('article',undefined,'plan'),title=el('h3',activities[p.activity]),remove=el('button','Remove scenario');remove.setAttribute('aria-label','Remove '+activities[p.activity]+', '+signedLat(p.latitude)+', day '+p.day);remove.addEventListener('click',()=>{previous=plans.slice();plans=plans.filter(x=>x!==p);notebook();$('undo').focus();});
 card.append(el('span','DAY '+p.day+' / '+signedLat(p.latitude),'panel-id'),title,el('p',hourLabel(p.start)+'–'+hourLabel(p.end)+' solar hour'),el('strong',p.status),el('p',hours(p.lit)+' lit / '+hours(p.dark)+' dark'),remove);return card;}));
 $('filter').disabled=!ready;$('undo').disabled=previous===null;$('clear').disabled=!plans.length;$('save').disabled=plans.length>=MAX_PLANS;
}
$('day').addEventListener('input',render);$('hour').addEventListener('input',render);
for(const id of ['band-a','band-b'])$(id).addEventListener('change',render);
document.querySelectorAll('[data-day]').forEach(btn=>btn.addEventListener('click',()=>{$('day').value=btn.dataset.day;render();}));
for(const id of ['start','duration'])$(id).addEventListener('input',renderLesson);
$('lesson-band').addEventListener('change',renderLesson);
$('save').addEventListener('click',()=>{if(!ready)return;try{const p=planFor(band('lesson-band'),num('day'),num('start'),num('duration'),$('activity').value);const next=addPlan(plans,p);previous=plans.slice();plans=next;$('filter').value='all';notebook();$('plan-feedback').textContent='Scenario added to this session notebook.';}catch(e){$('plan-feedback').textContent=e.message==='Duplicate notebook entry'?'This exact scenario is already saved. Change a setting first.':'The notebook is full or the window is invalid.';}});
$('clear').addEventListener('click',()=>{previous=plans.slice();plans=[];notebook();$('undo').focus();});
$('undo').addEventListener('click',()=>{if(previous===null)return;plans=previous;previous=null;notebook();$('filter').focus();});
$('filter').addEventListener('change',notebook);
async function load(){ready=false;$('loading').hidden=false;$('load-error').hidden=true;$('workspace').hidden=true;try{
 const r=await fetch('data/bands.json');if(!r.ok)throw Error('Unavailable');bands=validate(await r.json());fillSelect($('band-a'),'n40');fillSelect($('band-b'),'s40');fillSelect($('lesson-band'),'n40');ready=true;$('workspace').hidden=false;render();notebook();
 }catch{$('load-error').hidden=false;ready=false;}finally{$('loading').hidden=true;}}
$('retry').addEventListener('click',load);load();
