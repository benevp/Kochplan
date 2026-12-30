import R from './rezepte.js';
// Zusatz für jedes Gericht (pro Portion)
const BASIS='1 g Jodsalz;1 TL Leinöl (erst am Ende);15 g Mandeln;0.5 Stk Paranüsse;1 Stk Obst (z. B. Kiwi oder Orange)';
export const heute = () => new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'});
export const plus = (iso,n) => new Date(Date.parse(iso)+n*864e5).toISOString().slice(0,10);
// wechselndes Gemüse je Woche
const V={Brokkoli:['Brokkoli','Blumenkohl','Zucchini'],Paprika:['Paprika','Zucchini'],Blattspinat:['Blattspinat','Mangold'],Karotte:['Karotte','Pastinake'],Rotkohl:['Rotkohl','Weißkohl'],Hokkaido:['Hokkaido','Süßkartoffel']};
export const AUS=new Set(R.flatMap((r,i)=>/suppe|eintopf|minestrone|ramen|gulasch|chili sin/i.test(r[0])?[i]:[]));
export function gericht(iso,s){
  const tag=Math.floor(Date.parse(iso)/864e5), nein={...s.nein};AUS.forEach(x=>nein[x]=true);
  let i=s.swap?.[iso];
  if(i===undefined||nein[i]){ i=tag%R.length; for(let k=0;nein[i]&&k<R.length;k++) i=(i+11)%R.length; }
  const [n,min,z,text]=R[i], e=s.edit?.[iso];
  const w=t=>t.replace(/Brokkoli|Paprika(?!pulver)|Blattspinat|Karotte|Rotkohl|Hokkaido/g,m=>V[m][(Math.floor(tag/7)+i)%V[m].length]);
  return {i,min,text:w(text),n:e?.n||w(n),z:e?.z||w(z+';'+BASIS).split(';').join('\n')};
}
// [Name, Packungsgröße, Gebinde]
const P=[[/käse/,150,'Packung'],[/Kokosmilch/,400,'Dose'],[/gehackte Tomaten/,400,'Dose'],[/passierte/,500,'Packung'],[/Kichererbsen|bohnen|weiße Bohnen/i,240,'Dose'],[/^Mais$/,140,'Dose'],[/Tofu|Tempeh|Hafersahne|spinat|Hummus/i,200,'Packung'],[/chunks/,180,'Packung'],[/Champignons/,250,'Packung'],[/Feldsalat/,150,'Packung'],[/Edamame|Erbsen$/,300,'Packung'],[/Gnocchi/,400,'Packung']];
const ST=[[/Schnitzel/,2],[/wraps/i,4],[/tortillas/i,6]];
const de=x=>String(+x.toFixed(1)).replace('.',',');
export const einkauf=(g,p=2)=>g.z.split('\n').filter(Boolean).map(l=>{
  const m=l.match(/^\s*([\d.,]+)\s+(\S+)\s+(.*)$/); if(!m)return l;
  const x=parseFloat(m[1].replace(',','.'))*p,[,,u,name]=m;
  if(u=='g'||u=='ml'){const k=P.find(q=>q[0].test(name));
    if(k){const n=Math.ceil(x/k[1]);return `${n} ${k[2]}${n>1?(k[2]=='Dose'?'n':'en'):''} ${name} (je ${k[1]} ${u})`}}
  if(u=='Stk'){const k=ST.find(q=>q[0].test(name));
    if(k){const n=Math.ceil(x/k[1]);return `${n} Packung${n>1?'en':''} ${name} (je ${k[1]} Stk)`}
    return `${Math.ceil(x)} Stk ${name}`}
  return `${de(x)} ${u} ${name}`;
});
