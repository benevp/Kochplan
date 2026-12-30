import R from './rezepte.js';
export const heute = () => new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'});
export const plus = (iso,n) => new Date(Date.parse(iso)+n*864e5).toISOString().slice(0,10);
export function gericht(iso,s){
  const i = s.swap?.[iso] ?? Math.floor(Date.parse(iso)/864e5) % R.length;
  const [n,min,z,text] = R[i], e = s.edit?.[iso];
  return {i,min,text,n:e?.n||n,z:e?.z||z.split(';').join('\n')};
}
export const einkauf = (g,p=2) => g.z.split('\n').filter(Boolean).map(l =>
  l.replace(/^\s*[\d.,]+/, m => String(+(parseFloat(m.replace(',','.'))*p).toFixed(1)).replace('.',',')));
