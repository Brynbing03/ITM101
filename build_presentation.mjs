import fs from 'node:fs/promises';
import { Presentation, PresentationFile } from '@oai/artifact-tool';

const out = 'presentation_output';
await fs.mkdir(out, { recursive: true });

const p = Presentation.create({ slideSize: { width: 1280, height: 720 } });
const C = { ink: '#16302B', green: '#248232', mint: '#DDF0E1', cream: '#F7F5EF', blue: '#2563EB', orange: '#F59E0B', red: '#B42318', gray: '#5E6B66', line: '#C9D6CF', white: '#FFFFFF' };
const add = (slide, geometry, x, y, w, h, fill='none', line='none') => slide.shapes.add({geometry, position:{left:x,top:y,width:w,height:h}, fill, line:{style:'solid',fill:line,width:line==='none'?0:1}});
const txt = (slide, text, x, y, w, h, size, color=C.ink, bold=false, align='left') => { const s=add(slide,'textbox',x,y,w,h); s.text=text; s.text.style={fontSize:`${size}pt`,color,bold,align}; return s; };
const title = (slide, kicker, heading, sub='') => { txt(slide,kicker.toUpperCase(),70,44,600,24,12,C.green,true); txt(slide,heading,70,78,1120,62,32,C.ink,true); if(sub) txt(slide,sub,72,146,1080,40,16,C.gray,false); };
const footer = (slide, n) => { txt(slide,'ITM 101  |  My Day',70,678,300,18,10,C.gray,true); txt(slide,String(n).padStart(2,'0'),1180,678,40,18,10,C.gray,true,'right'); };
const bullet = (slide, text, x, y, w, size=19, color=C.ink) => { txt(slide,'•',x,y,w,30,size,C.green,true); txt(slide,text,x+28,y,w-28,44,size,color,false); };

// 1. Cover
{ const s=p.slides.add(); s.background.fill=C.cream; add(s,'rect',0,0,1280,720,C.cream); add(s,'rect',0,0,1280,18,C.green); add(s,'rect',820,0,460,720,C.green); txt(s,'MY DAY',78,82,300,34,16,C.green,true); txt(s,'A cloud-ready calendar for turning goals into time',78,158,680,150,42,C.ink,true); txt(s,'ITM 101 Final Team Presentation',82,340,560,36,20,C.gray,false); txt(s,'Decision request: approve a pilot deployment for a small team',82,405,620,34,18,C.ink,false); txt(s,'Team [#]  |  [Team name]  |  [Names]',82,610,620,24,14,C.gray,false); // editable visual
  add(s,'rect',900,100,250,70,C.white,'none'); txt(s,'TODAY',930,118,180,22,12,C.green,true); txt(s,'Focus block',930,145,180,24,18,C.ink,true);
  add(s,'rect',870,205,310,86,C.white,'none'); txt(s,'GOALS',900,222,220,22,12,C.blue,true); txt(s,'3 of 4 sessions complete',900,250,240,24,17,C.ink,true);
  add(s,'rect',900,335,230,180,C.white,'none'); txt(s,'WEEK',930,356,150,22,12,C.orange,true); txt(s,'M  T  W  T  F',930,395,180,22,16,C.ink,true); txt(s,'▦  ▦  ▦  ▦  ▦',930,430,180,35,24,C.green,true); txt(s,'One place to plan, act, and review',930,476,180,30,12,C.gray,false);
  footer(s,1); }

// 2. Problem
{ const s=p.slides.add(); s.background.fill=C.cream; title(s,'01  Business problem','Time is scattered across tools','A small organization needs one dependable place to plan work and see whether priorities are happening.');
  add(s,'rect',72,230,510,310,C.mint,'none'); txt(s,'THE CURRENT COST',102,260,300,24,13,C.green,true); bullet(s,'Tasks live in separate notes, calendars, and memory',102,312,420,18); bullet(s,'Recurring commitments are easy to miss',102,370,420,18); bullet(s,'Progress is hard to review at a glance',102,428,420,18); bullet(s,'Phone access drops when connectivity drops',102,486,420,18);
  add(s,'line',650,260,650,530,'none',C.line); txt(s,'EXECUTIVE OUTCOME',720,260,360,24,13,C.blue,true); txt(s,'A shared scheduling experience that reduces friction between intention and execution.',720,310,410,100,28,C.ink,true); txt(s,'Success means faster planning, fewer missed sessions, and a clear path from pilot to broader rollout.',720,450,390,70,18,C.gray,false); footer(s,2); }

// 3. Solution
{ const s=p.slides.add(); s.background.fill=C.cream; title(s,'02  Solution','My Day combines schedule, goals, and progress','The app is a responsive web app with a local-first experience and cloud-ready identity.');
  add(s,'rect',72,230,260,250,C.green,'none'); txt(s,'PLAN',102,265,200,25,15,C.white,true); txt(s,'Today, week, and month views\n\nDrag, resize, repeat, and categorize tasks',102,315,200,120,20,C.white,false);
  add(s,'rect',382,230,260,250,C.blue,'none'); txt(s,'COMMIT',412,265,200,25,15,C.white,true); txt(s,'Goals become scheduled sessions\n\nProgress counts completed work, not just planned work',412,315,200,120,20,C.white,false);
  add(s,'rect',692,230,260,250,C.orange,'none'); txt(s,'REVIEW',722,265,200,25,15,C.white,true); txt(s,'Goal reports and history\n\nQuick notes, backup/restore, and undo reduce risk',722,315,200,120,20,C.white,false);
  txt(s,'Cloud technology fit: Firebase Authentication supports Google sign-in; static hosting keeps the front end simple to deploy.',72,565,1050,35,16,C.gray,false); footer(s,3); }

// 4. How it works
{ const s=p.slides.add(); s.background.fill=C.cream; title(s,'03  How the app works','A simple workflow with resilient storage','Each interaction creates a clear record of what was planned, completed, or changed.');
  const xs=[100,360,620,880]; const heads=['1  CAPTURE','2  SCHEDULE','3  COMPLETE','4  REVIEW']; const bodies=['Add a task, goal, note, or inbox item.','Set time, duration, recurrence, category, or goal.','Mark the occurrence complete, even when the series continues.','Compare completed and scheduled sessions by day, week, month, or year.'];
  for(let i=0;i<4;i++){ add(s,'rect',xs[i],270,200,210,i===0?C.mint:i===1?'#E7EDFF':i===2?'#FFF1D6':'#F2E9FF','none'); txt(s,heads[i],xs[i]+20,300,160,28,13,i===1?C.blue:i===2?'#A35A00':C.green,true); txt(s,bodies[i],xs[i]+20,350,160,100,18,C.ink,false); if(i<3) txt(s,'→',xs[i]+214,350,35,30,24,C.gray,true,'center'); }
  txt(s,'Technical evidence in the codebase: recurring-task exception handling, localStorage persistence, JSON backup validation, and 20+ automated scheduling checks.',90,555,1080,34,16,C.gray,false); footer(s,4); }

// 5. Cost
{ const s=p.slides.add(); s.background.fill=C.cream; title(s,'04  Cost case','Pilot cost stays low because the architecture is light','Planning estimate for a 25-user pilot. Final pricing depends on usage, domain choice, and whether shared cloud data is added.');
  txt(s,'PILOT COST MODEL',82,230,420,24,13,C.green,true); const rows=[['Static hosting','Free tier / existing school host','$0'],['Firebase Auth','Google sign-in, within no-cost usage','$0'],['Domain','Optional custom domain','$12–20 / yr'],['Implementation','Team labor already invested','Sunk cost'],['Contingency','Monitoring, support, small add-ons','$10 / mo']];
  let y=275; for(const [a,b,c] of rows){ add(s,'line',82,y+42,555,1,'none',C.line); txt(s,a,82,y,150,28,17,C.ink,true); txt(s,b,245,y,260,28,15,C.gray,false); txt(s,c,520,y,115,28,17,C.green,true,'right'); y+=55; }
  add(s,'rect',760,250,360,190,C.green,'none'); txt(s,'EXPECTED PILOT RUN RATE',795,285,290,26,14,C.white,true); txt(s,'$0–$10',795,335,260,56,42,C.white,true); txt(s,'per month, excluding labor',798,402,240,24,16,C.white,false);
  txt(s,'Scale path: add Firestore only when cross-device synchronization is required. Firebase documents a no-cost Spark plan plus pay-as-you-go Blaze pricing beyond quotas.',760,500,370,82,15,C.gray,false); footer(s,5); }

// 6. Reliability
{ const s=p.slides.add(); s.background.fill=C.cream; title(s,'05  Reliability & availability','The pilot protects user work at the point of failure','Local-first storage keeps the schedule usable; cloud services add identity and a path to shared data.');
  const items=[['Works offline after first load','Service worker caches app files; schedule changes save in the browser.'],['Recovers from mistakes','Undo covers recent task/goal/import changes; JSON backup supports transfer.'],['Limits data loss','Local browser storage is immediate, while backups provide a portable recovery path.'],['Evidence before rollout','Automated tests cover recurrence, goal math, overlaps, midnight carry-over, and backup rejection.']];
  let y=235; for(const [h,b] of items){ txt(s,'✓',90,y,30,28,22,C.green,true); txt(s,h,135,y,330,28,19,C.ink,true); txt(s,b,480,y,610,42,16,C.gray,false); y+=82; }
  add(s,'rect',90,585,1010,1,'none',C.line); txt(s,'Risk to manage: local data is browser-specific today. Mitigation: keep export/restore visible in the pilot and add authenticated cloud sync as the next phase.',90,610,1020,38,16,C.red,true); footer(s,6); }

// 7. Comparison and ask
{ const s=p.slides.add(); s.background.fill=C.cream; title(s,'06  Competitive fit','My Day is the best fit for a focused pilot','The decision is about matching the problem, not buying the largest platform.');
  const cols=[90,365,600,835]; const headers=['Criteria','My Day','Generic calendar','Task manager']; for(let i=0;i<4;i++){ add(s,'rect',cols[i],235,i===0?270:220,46,i===1?C.green:C.ink,'none'); txt(s,headers[i],cols[i]+12,250,i===0?240:190,20,14,C.white,true); }
  const data=[['Goal sessions tied to time','Strong','Partial','Partial'],['Offline use on phone','Strong','Varies','Varies'],['Custom workflow for this team','Strong','Low','Medium'],['Pilot cost','Low','Low to medium','Low to medium'],['Cross-device shared data today','Next phase','Strong','Strong']]; let y=281; for(const row of data){ for(let i=0;i<4;i++){ add(s,'rect',cols[i],y,i===0?270:220,50,i===0?C.mint:C.white,'none'); txt(s,row[i],cols[i]+12,y+14,i===0?240:190,22,15,i===1?C.green:C.ink,i===1); } y+=50; }
  txt(s,'DECISION REQUEST',90,570,250,22,13,C.green,true); txt(s,'Approve a 25-user pilot, measure missed sessions and weekly active use, then decide on shared cloud sync.',90,605,920,38,24,C.ink,true); footer(s,7); }

for (const [i, slide] of p.slides.items.entries()) { const png=await p.export({slide,format:'png',scale:1}); await fs.writeFile(`${out}/slide-${String(i+1).padStart(2,'0')}.png`,new Uint8Array(await png.arrayBuffer())); }
const pptx=await PresentationFile.exportPptx(p); await pptx.save(`${out}/My-Day-ITM101-Final-Presentation.pptx`);
console.log(`${p.slides.items.length} slides written to ${out}`);
