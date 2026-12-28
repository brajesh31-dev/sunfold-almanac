export const TILT=23.4, DAYS=365, MAX_PLANS=6;
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
const expected=Object.freeze({s75:-75,s60:-60,s40:-40,s23:-23.4,eq:0,n23:23.4,n40:40,n60:60,n75:75});
export function validate(data){
 if(data?.model!=='idealized-geometric-365'||data.tilt!==TILT||data.cycleDays!==DAYS||data.source!=='https://science.nasa.gov/earth/facts/'||!Array.isArray(data.bands)||data.bands.length!==9)throw Error('Invalid classroom bands');
 return Object.entries(expected).map(([id,latitude])=>{const b=data.bands.find(x=>x?.id===id);if(!b||typeof b.label!=='string'||b.label.length>70||!b.label.trim()||b.latitude!==latitude)throw Error('Invalid band');return {id,label:b.label,latitude};});
}
export function declination(day){if(!Number.isInteger(day)||day<0||day>=DAYS)throw Error('Invalid cycle day');return deg(Math.asin(Math.sin(rad(TILT))*Math.sin(2*Math.PI*day/DAYS)));}
export function daylight(latitude,day){
 if(!Number.isFinite(latitude)||Math.abs(latitude)>75)throw Error('Invalid classroom latitude');
 const delta=declination(day),x=-Math.tan(rad(latitude))*Math.tan(rad(delta));
 const hours=x<=-1?24:x>=1?0:24*Math.acos(x)/Math.PI;
 return {declination:delta,hours,start:12-hours/2,end:12+hours/2,noonAltitude:90-Math.abs(latitude-delta),state:hours===24?'Continuous daylight':hours===0?'Continuous darkness':'Alternating daylight and darkness'};
}
export function solarAltitude(latitude,day,hour){
 if(!Number.isFinite(hour)||hour<0||hour>24)throw Error('Invalid solar hour');
 const d=rad(daylight(latitude,day).declination),p=rad(latitude),h=rad((hour-12)*15);
 return deg(Math.asin(Math.max(-1,Math.min(1,Math.sin(p)*Math.sin(d)+Math.cos(p)*Math.cos(d)*Math.cos(h)))));
}
export function session(latitude,day,start,duration){
 if(!Number.isFinite(start)||!Number.isFinite(duration)||start<0||duration<=0||start+duration>24)throw Error('Invalid lesson window');
 const {start:a,end:b,hours}=daylight(latitude,day),end=start+duration;
 const lit=hours===0?0:Math.max(0,Math.min(end,b)-Math.max(start,a));
 return {start,end,duration,lit,dark:duration-lit,status:lit<1e-9?'Dark window':duration-lit<1e-9?'Fully lit window':'Partly lit window'};
}
export function planFor(band,day,start,duration,activity){if(!['shadow-sketch','leaf-sketch','sky-notes'].includes(activity))throw Error('Invalid classroom activity');return {...session(band.latitude,day,start,duration),band:band.id,latitude:band.latitude,day,activity};}
export function addPlan(plans,plan){if(plans.length>=MAX_PLANS)throw Error('Notebook full');if(plans.some(p=>['band','day','start','duration','activity'].every(k=>p[k]===plan[k])))throw Error('Duplicate notebook entry');return [...plans,plan];}
export function filteredPlans(plans,filter){return filter==='all'?plans:plans.filter(p=>({lit:'Fully lit window',part:'Partly lit window',dark:'Dark window'}[filter]===p.status));}
export const signedLat=n=>n===0?'0°':Math.abs(n)+'° '+(n>0?'N':'S');
export function hourLabel(h){const total=Math.max(0,Math.min(1440,Math.round(h*60)));return String(Math.floor(total/60)).padStart(2,'0')+':'+String(total%60).padStart(2,'0');}
