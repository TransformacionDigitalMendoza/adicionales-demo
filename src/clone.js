import {days,special,RATE,EVENT} from './config.js';
export function clonePlan(old,month,id,date){
 const move=value=>{const [y,m,d]=value.split('-').map(Number);const [oy,om]=old.meta.month.split('-').map(Number);const [ty,tm]=month.split('-').map(Number);const target=new Date(Date.UTC(ty,tm-1+(y-oy)*12+m-om,1));const last=new Date(Date.UTC(target.getUTCFullYear(),target.getUTCMonth()+1,0)).getUTCDate();target.setUTCDate(Math.min(d,last));return target.toISOString().slice(0,10)};
 return {id,status:'Borrador',meta:{...old.meta,month,date},people:old.people.map(p=>({...p,activities:p.activities.map(a=>{const start=move(a.start),end=move(a.end),ev=special(a.type);return {...a,start,end,weekend:ev?null:days(start,end).filter(d=>d===0||d===6).length,amount:ev?EVENT:a.type==='Servicios por hora'?Math.round(Number(a.hours)*RATE*100)/100:Number(a.manual)}})}))};
}
