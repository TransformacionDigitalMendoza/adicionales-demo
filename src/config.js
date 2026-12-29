export const RATE=8000, EVENT=120000;
export const all=['Turismo','Cultura','RRHH','Desarrollo Económico','Gobierno Abierto','Sistemas','Ventanilla Única','Catastro','Ambiente','Acción Social','Salud','Estacionamiento Medido','Rentas','Dirección de Salud','Atención y Cercanía','Juzgados','CDR','Gobierno','DTD'].sort((a,b)=>a.localeCompare(b,'es'));
export const areas={'Servicios por hora':all,'Territorio':['Ambiente','Acción Social','Salud'],'Administrativo':all,'General':all,'Operativo':['Ambiente'],'Contralor':['Estacionamiento Medido'],'Profesionales':all,'Evento especial – Masiva':['Rentas'],'Evento especial – Plan Sumar':['Dirección de Salud'],'Evento especial – Acomodadores':['Cultura'],'Evento especial – Atención al público':['Ventanilla Única','Atención y Cercanía','Juzgados','CDR'],'Eventos especiales por pedido previo':['Gobierno','Desarrollo Económico','DTD','Cultura','Turismo','Ambiente']};
export const special=t=>t.startsWith('Evento');
export function days(a,b){if(!a||!b||a>b)return [];let d=new Date(a+'T12:00:00Z'),end=new Date(b+'T12:00:00Z'),r=[];while(d<=end){r.push(d.getUTCDay());d.setUTCDate(d.getUTCDate()+1)}return r;}
export const money=n=>Number(n).toLocaleString('es-AR',{style:'currency',currency:'ARS'});
export const total=p=>p.activities.reduce((s,a)=>s+Math.round(a.amount*100),0)/100;
