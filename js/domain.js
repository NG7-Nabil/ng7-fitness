/* NG7 FITNESS rebuild — pure domain logic. No DOM, no storage:
   unit-testable in Node (tests/regression-rebuild.mjs). */

export const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
export const num=(v,fb=0)=>{const n=Number(v);return Number.isFinite(n)?n:fb;};
/* Clamp user numeric input: invalid/zero/huge never poison state. */
export const clampWeight=v=>clamp(Math.round(num(v)*100)/100,0,400);
export const clampReps=v=>clamp(Math.round(num(v)),0,100);
export const clampDuration=v=>clamp(Math.round(num(v)),0,86400);
export const clampSets=v=>clamp(Math.round(num(v,3))||3,1,20);

/* ---------- dates (local, Monday-first) ---------- */
export const pad=n=>String(n).padStart(2,'0');
export const isoOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
export const todayIso=(now=new Date())=>isoOf(now);
export function parseIso(s){const[a,b,c]=String(s).split('-').map(Number);return new Date(a,(b||1)-1,c||1);}
export function addDays(d,n){const x=new Date(d);x.setDate(x.getDate()+n);return x;}
export const dowMon=d=>((d.getDay()+6)%7)+1; /* Mon=1..Sun=7 */
export const mondayOf=d=>addDays(d,-(dowMon(d)-1));
export function weekDates(offset=0,now=new Date()){
  const mon=addDays(mondayOf(now),offset*7);
  return Array.from({length:7},(_,i)=>isoOf(addDays(mon,i)));
}
export const fmtDur=sec=>{sec=Math.max(0,Math.round(num(sec)));
  const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;
  return h?h+':'+pad(m)+':'+pad(s):m+':'+pad(s);};

/* ---------- program / sessions ---------- */
export const programItems=(state,dow)=>state.programExercises
  .filter(p=>p.dayOfWeek===dow).slice().sort((a,b)=>a.sortOrder-b.sortOrder);
export const programDay=(state,dow)=>state.programDays.find(d=>d.dayOfWeek===dow)||null;
export const exerciseById=(state,id)=>state.exercises.find(e=>e.id===id)||null;

export function dayStatus(state,dateIso,today=todayIso()){
  const dow=dowMon(parseIso(dateIso)),pd=programDay(state,dow),s=state.sessions[dateIso];
  if(s&&s.status==='COMPLETED')return'completed';
  if(s&&s.status==='IN_PROGRESS')return'in_progress';
  if(pd&&(pd.type==='REST'||pd.type==='RECOVERY'))return pd.type==='REST'?'rest':'recovery';
  if(dateIso<today&&pd&&pd.type==='WORKOUT')return'missed';
  return'not_started';
}
export function completionPct(state,dateIso){
  const s=state.sessions[dateIso];
  if(s){const sets=s.items.filter(i=>!i.skipped)
      .flatMap(i=>i.sets.filter(x=>!x.warmup));
    if(!sets.length)return s.status==='COMPLETED'?100:0;
    return Math.round(100*sets.filter(x=>x.done).length/sets.length);}
  const dow=dowMon(parseIso(dateIso));
  return programItems(state,dow).length?0:
    (programDay(state,dow)?.type==='REST'?100:0);
}
export function weekProgress(state,offset=0,now=new Date()){
  const dates=weekDates(offset,now);
  const planned=dates.filter(d=>{const dow=dowMon(parseIso(d)),pd=programDay(state,dow);
    return pd&&pd.type!=='REST'&&programItems(state,dow).length>0;});
  const done=planned.filter(d=>state.sessions[d]?.status==='COMPLETED').length;
  return{done,planned:planned.length,
    pct:planned.length?Math.round(100*done/planned.length):0,dates};
}

/* ---------- time buckets (preserved from v10, timestamp-based) ---------- */
export const TIMER_STATES=['training','searching','waiting','paused','resting'];
export const emptyBuckets=()=>({training:0,searching:0,waiting:0,paused:0,resting:0});
export function sessionTimes(s,now=Date.now()){
  const b=Object.assign(emptyBuckets(),s?.timeBuckets||{});
  TIMER_STATES.forEach(k=>b[k]=Math.max(0,num(b[k])));
  if(s&&s.timerSince&&TIMER_STATES.includes(s.timerState)&&s.status!=='COMPLETED')
    b[s.timerState]+=Math.max(0,Math.floor((now-s.timerSince)/1000));
  b.total=TIMER_STATES.reduce((a,k)=>a+b[k],0);
  return b;
}
export function setTimerState(s,next,now=Date.now()){
  if(!s||s.status==='COMPLETED'||!TIMER_STATES.includes(next))return s;
  const b=sessionTimes(s,now);
  s.timeBuckets={training:b.training,searching:b.searching,waiting:b.waiting,
    paused:b.paused,resting:b.resting};
  s.timerState=next;s.timerSince=now;s.durationSec=b.training;
  s.runningSince=next==='training'?now:null;
  return s;
}

/* ---------- logging math: volume / PRs / history (warm-ups excluded) ---------- */
export const doneSets=item=>(item?.sets||[]).filter(x=>x.done&&!x.warmup);
export function sessionVolume(s){
  if(!s)return 0;
  return Math.round(s.items.filter(i=>!i.skipped)
    .reduce((a,i)=>a+doneSets(i).reduce((x,y)=>x+num(y.weightKg)*num(y.reps),0),0)*10)/10;
}
export function sessionSetCount(s){
  return s?s.items.filter(i=>!i.skipped).reduce((a,i)=>a+doneSets(i).length,0):0;
}
export function personalRecords(state){
  const map={};
  Object.values(state.sessions).forEach(s=>s.items.forEach(i=>{
    doneSets(i).forEach(x=>{if(!(x.weightKg>0&&x.reps>0))return;
      const cur=map[i.exerciseId];
      if(!cur||x.weightKg>cur.weightKg||(x.weightKg===cur.weightKg&&x.reps>cur.reps))
        map[i.exerciseId]={exerciseId:i.exerciseId,weightKg:x.weightKg,reps:x.reps,date:s.date};});}));
  return Object.values(map).sort((a,b)=>b.weightKg-a.weightKg);
}
export function weightHistory(state,exId){
  const byDate={};
  Object.values(state.sessions).forEach(s=>{
    const item=s.items.find(i=>i.exerciseId===exId);if(!item)return;
    const top=Math.max(0,...doneSets(item).map(x=>num(x.weightKg)));
    if(top>0)byDate[s.date]=Math.max(byDate[s.date]||0,top);});
  return Object.entries(byDate).sort().map(([date,kg])=>({date,kg}));
}
export function lastSet(state,exId,excludeDate=null){
  const dates=Object.keys(state.sessions).filter(d=>d!==excludeDate).sort().reverse();
  for(const d of dates){
    const item=state.sessions[d].items.find(i=>i.exerciseId===exId);
    if(item){const done=[...item.sets].reverse()
      .find(x=>x.done&&!x.warmup&&(x.weightKg>0||x.reps>0||x.durationSec>0));
      if(done)return done;}}
  return null;
}
export function lastSessionSets(state,exId,excludeDate){
  const dates=Object.keys(state.sessions).filter(d=>d!==excludeDate).sort().reverse();
  for(const d of dates){
    const item=state.sessions[d].items.find(i=>i.exerciseId===exId);
    if(item){const done=doneSets(item).filter(x=>x.weightKg>0||x.reps>0);
      if(done.length)return done;}}
  return null;
}
/* Double-progression suggestion (v10 behaviour preserved). */
export function smartSuggestion(state,exId,repsText,excludeDate){
  const done=lastSessionSets(state,exId,excludeDate);
  if(!done)return null;
  const nums=String(repsText||'').match(/\d+/g)?.map(Number)||[];
  const top=nums.length?Math.max(...nums):10,bottom=nums.length?Math.min(...nums):top;
  const weight=Math.max(...done.map(x=>num(x.weightKg)));
  if(weight>0&&done.every(x=>x.reps>=top))
    return{kind:'weight',weightKg:Math.round((weight+2.5)*2)/2,addKg:2.5};
  if(done.every(x=>x.reps>=bottom))return{kind:'rep',weightKg:weight};
  return{kind:'repeat',weightKg:weight};
}
export function plateCalc(targetKg,barKg=20){
  const plates=[25,20,15,10,5,2.5,1.25];
  let perSide=Math.max(0,(num(targetKg)-num(barKg,20))/2);const out=[];
  for(const p of plates){const n=Math.floor((perSide+1e-9)/p);
    if(n>0){out.push({plate:p,count:n});perSide=Math.round((perSide-n*p)*100)/100;}}
  const loaded=num(barKg,20)+2*out.reduce((a,x)=>a+x.plate*x.count,0);
  return{perSide:out,loadedKg:Math.round(loaded*100)/100};
}
export function warmupRamp(workingKg){
  if(!workingKg||workingKg<=20)return[{weightKg:20,reps:8},{weightKg:20,reps:5}];
  const r25=v=>Math.max(20,Math.round(v/2.5)*2.5);
  return[{weightKg:20,reps:8},{weightKg:r25(workingKg*.5),reps:5},
    {weightKg:r25(workingKg*.7),reps:3},{weightKg:r25(workingKg*.85),reps:1}]
    .filter((x,i,a)=>i===0||x.weightKg>a[i-1].weightKg)
    .filter(x=>x.weightKg<workingKg);
}

/* ---------- stats / analytics ---------- */
export function rangeStart(range,now=new Date()){
  if(range==='week')return isoOf(mondayOf(now));
  if(range==='month')return isoOf(addDays(now,-29));
  if(range==='year')return isoOf(addDays(now,-364));
  return'0000-01-01';
}
export function statsFor(state,range,now=new Date()){
  const from=rangeStart(range,now);
  const inRange=Object.values(state.sessions).filter(s=>s.date>=from);
  const done=inRange.filter(s=>s.status==='COMPLETED');
  let sets=0,exercises=0,volume=0;const muscle={},effort={easy:0,good:0,hard:0};
  inRange.forEach(s=>{volume+=sessionVolume(s);
    s.items.forEach(i=>{if(i.skipped)return;
      doneSets(i).forEach(x=>{if(effort[x.effort]!==undefined)effort[x.effort]++;});
      const d=doneSets(i).length;
      if(d>0){exercises++;sets+=d;
        const g=exerciseById(state,i.exerciseId)?.muscleGroup||'Custom';
        muscle[g]=(muscle[g]||0)+d;}});});
  const sum=k=>done.reduce((a,s)=>a+sessionTimes(s)[k],0);
  const most=Object.entries(muscle).sort((a,b)=>b[1]-a[1])[0];
  return{done:done.length,incomplete:inRange.length-done.length,sets,exercises,
    volume:Math.round(volume*10)/10,duration:sum('training'),
    searching:sum('searching'),waiting:sum('waiting'),effort,muscle,
    mostTrained:most?most[0]:null,sessions:inRange};
}
/* Latest completed session vs the previous completed session on the
   same weekday — honest comparison from real data only. */
export function sessionComparison(state,dateIso=null){
  const done=Object.values(state.sessions)
    .filter(s=>s.status==='COMPLETED').sort((a,b)=>b.date.localeCompare(a.date));
  const cur=dateIso?done.find(s=>s.date===dateIso):done[0];
  if(!cur)return null;
  const dow=dowMon(parseIso(cur.date));
  const prev=done.find(s=>s.date<cur.date&&dowMon(parseIso(s.date))===dow);
  if(!prev)return{current:cur,previous:null};
  const m=s=>({volume:sessionVolume(s),sets:sessionSetCount(s),
    time:sessionTimes(s).training});
  const a=m(cur),b=m(prev);
  return{current:cur,previous:prev,
    delta:{volume:Math.round((a.volume-b.volume)*10)/10,
      sets:a.sets-b.sets,time:a.time-b.time},cur:a,prev:b};
}

/* ---------- readiness: banded vocabulary, no fake % ---------- */
/* sleep/fatigue/soreness each 1..3 where 3 = best (slept well / fresh /
   not sore). Legacy v10 readiness {sleep,soreness,energy} is normalised
   in store.js to this shape. */
export function readinessBand(r){
  if(!r)return null;
  const vals=['sleep','fatigue','soreness'].map(k=>clamp(Math.round(num(r[k],2))||2,1,3));
  const score=vals.reduce((a,b)=>a+b,0)/3;
  return score>=2.34?'ready':score>=1.67?'steady':'ease';
}

/* ---------- boxing round timer math (timestamp-based) ---------- */
export function boxingPlan(cfg){
  const rounds=clamp(Math.round(num(cfg?.rounds,3))||3,1,30);
  const workSec=clamp(Math.round(num(cfg?.workSec,120))||120,10,3600);
  const restSec=clamp(Math.round(num(cfg?.restSec,60))||60,0,3600);
  const prepSec=clamp(Math.round(num(cfg?.prepSec,10)),0,600);
  const phases=[];
  if(prepSec>0)phases.push({kind:'prep',round:1,sec:prepSec});
  for(let r=1;r<=rounds;r++){
    phases.push({kind:'work',round:r,sec:workSec});
    if(r<rounds&&restSec>0)phases.push({kind:'rest',round:r,sec:restSec});
  }
  return{rounds,workSec,restSec,prepSec,phases,
    totalSec:phases.reduce((a,p)=>a+p.sec,0)};
}
/* Position inside the plan at `elapsedSec` (pauses already excluded by
   the caller via accumulated timestamps). */
export function boxingAt(plan,elapsedSec){
  let t=Math.max(0,num(elapsedSec));
  for(let i=0;i<plan.phases.length;i++){
    const p=plan.phases[i];
    if(t<p.sec)return{index:i,kind:p.kind,round:p.round,
      remaining:p.sec-t,phaseSec:p.sec,done:false,
      roundsDone:plan.phases.slice(0,i).filter(x=>x.kind==='work').length};
    t-=p.sec;
  }
  return{index:plan.phases.length,kind:'done',round:plan.rounds,remaining:0,
    phaseSec:0,done:true,roundsDone:plan.rounds};
}

/* ---------- rest timer math (timestamp-based, refresh-safe) ---------- */
export function restRemaining(timer,now=Date.now()){
  if(!timer)return 0;
  if(timer.pausedLeft!=null)return Math.max(0,num(timer.pausedLeft));
  return Math.max(0,Math.ceil((num(timer.endsAt)-now)/1000));
}

/* ---------- bottom-menu droplet geometry (pure, RTL/LTR identical:
   all values are physical px inside the nav box) ---------- */
export const clampNav=(x,min,max)=>clamp(x,min,max);
export function nearestIndex(centers,x){
  let best=0,bd=Infinity;
  centers.forEach((c,i)=>{const d=Math.abs(c-x);if(d<bd){bd=d;best=i;}});
  return best;
}
/* Tap: glide from the indicator's CURRENT x to the tapped option's x.
   Never teleports to / centers on the finger. */
export function tapTarget(geo,index){return{x:geo[index].x,w:geo[index].w,index};}
/* Drag: grab offset = indicatorX - fingerX at press, kept for the whole
   drag so the first frame cannot jump and tracking is 1:1. */
export function dragX(geo,width,fingerX,grabOffset){
  const min=Math.min(...geo.map(g=>g.x));
  const max=Math.max(...geo.map(g=>g.x+g.w))-width;
  return clampNav(fingerX+grabOffset,min,Math.max(min,max));
}
/* Track bounds (Nabil, 2026-12-28): the indicator must NEVER poke
   outside its track at far-left/far-right drag. Stretch scales about
   the centre, so at an extreme it grew past the track padding by up
   to ~11px. indicatorVisualX shifts the PAINTED x inward just enough
   that the stretched droplet stays inside [pad, trackW-pad] — stretch
   inward only. The logical x (grab offset, release, settle) is
   untouched, so 1:1 tracking and nearest-settle do not change; the
   shift is exactly the would-be overflow and vanishes as stretch
   decays. Coordinates: px inside the track padding box. */
export function indicatorVisualX(x,w,sx,trackW,pad=6){
  const scaled=w*Math.max(1,sx),half=(scaled-w)/2;
  const lo=pad+half,hi=trackW-pad-scaled+half;
  if(hi<lo)return(trackW-w)/2; /* wider than track: centre it */
  return clampNav(x,lo,hi);
}
export function indicatorOverflow(x,w,sx,trackW,pad=6){
  const scaled=w*Math.max(1,sx),half=(scaled-w)/2;
  const left=x-half,right=x-half+scaled;
  return Math.max(0,pad-left,right-(trackW-pad));
}
export function releaseTarget(geo,width,currentX,activeIndex){
  const index=nearestIndex(geo.map(g=>g.center),currentX+width/2);
  return{index,x:geo[index].x,w:geo[index].w,changed:index!==activeIndex};
}
/* Droplet stretch while gliding: peaks mid-flight, zero at both ends,
   so it settles exactly with no rebound. */
/* NG7 glass swell: while the finger holds/drags the menu droplet it
   grows like a liquid-glass drop (video reference 2026-12-30); swell
   0 = rest, 1 = fully swollen under the finger. Height grows more
   than width; horizontal growth still passes through
   indicatorVisualX so the swollen droplet never pokes outside the
   track at either extreme. */
export function glassSwell(swell){
  const s=clamp(swell,0,1);
  return{sx:Number((1+.06*s).toFixed(4)),sy:Number((1+.13*s).toFixed(4))};
}
export function dropletStretch(progress,distance,reduced=false){
  if(reduced)return{sx:1,sy:1};
  const s=Math.min(.22,Math.abs(distance)/900)*Math.sin(Math.PI*clamp(progress,0,1));
  return{sx:Number((1+s).toFixed(4)),sy:Number((1-s*.45).toFixed(4))};
}
/* Ease-in-out: droplet accelerates, stretches, settles — max per-frame
   displacement stays small (no first-frame jump). CSS --ease mirrors it
   so indicator + content share one timeline/easing. */
export const easeGlide=p=>-(Math.cos(Math.PI*clamp(p,0,1))-1)/2;
/* Simulate the glide frame-by-frame; returns positions so tests can
   assert the max per-frame displacement (no one-frame jump). */
export function simulateGlide(fromX,toX,durationMs=320,fps=60,reduced=false){
  if(reduced||durationMs<=0)return[toX];
  const frames=Math.max(1,Math.round(durationMs/1000*fps)),out=[];
  for(let i=0;i<=frames;i++)
    out.push(fromX+(toX-fromX)*easeGlide(i/frames));
  out[out.length-1]=toX;
  return out;
}
export const maxFrameDelta=positions=>
  positions.reduce((m,p,i)=>i?Math.max(m,Math.abs(p-positions[i-1])):m,0);
