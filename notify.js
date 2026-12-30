import fs from 'fs';
import {heute,gericht,einkauf} from './plan.js';
const s = JSON.parse(fs.readFileSync('state.json'));
const g = gericht(heute(),s);
const r = await fetch('https://ntfy.sh/',{method:'POST',body:JSON.stringify({
  topic:process.env.NTFY_TOPIC, title:`Heute: ${g.n}`,
  message:'Einkaufen:\n• '+einkauf(g,s.portionen).join('\n• ')+'\n\nNicht vergessen: Vitamin B12',
  click:process.env.SEITE, tags:['seedling']})});
if(!r.ok) throw new Error('ntfy '+r.status);
