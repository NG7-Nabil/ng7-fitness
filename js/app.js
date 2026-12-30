/* NG7 FITNESS rebuild — app shell: router, liquid-glass droplet nav,
   event delegation, timers. Transform/opacity animation only, rAF
   while something moves, paint paused when hidden (timestamps keep
   the truth). */
import{loadState,saveState,seedState,importState,exportState,LS_KEY}from'./store.js';
import{t as tr,dirOf}from'./i18n.js';
import{VIEWS,NAV_VIEWS,navViewFor,viewOnboarding,esc,exName,toDisplay,
  unitLbl,busySheetHtml,alternativesSheetHtml,warmupSheetHtml,
  plateSheetHtml,plateResultHtml,pickerSheetHtml,pickerListHtml,
  customSheetHtml,confirmSheetHtml,restSheetHtml,completionSheetHtml}
  from'./views.js';
import{programItems,programDay,exerciseById,sessionTimes,setTimerState,
  personalRecords,lastSet,plateCalc,warmupRamp,fmtDur,todayIso,parseIso,
  dowMon,clamp,num,clampWeight,clampReps,clampDuration,boxingPlan,boxingAt,
  restRemaining,tapTarget,dragX,releaseTarget,dropletStretch,easeGlide,
  indicatorVisualX,glassSwell,
  nearestIndex,doneSets,sessionVolume,sessionSetCount}from'./domain.js';
import{PROGRAM_DAYS,PROGRAM_EXERCISES}from'./data.js';

let state=loadState();
const ui={view:'home',date:null,exerciseId:null,from:'home',weekOffset:0,
  progressRange:'week',prExercise:null,editDay:false,ob:null,search:'',
  groupFilter:'All',favOnly:false,historyShowAll:false,readinessDraft:{},
  readinessSkipped:false,sheetItem:null,pickerFor:null,customEditId:null,
  customAddToDay:false,pendingDeleteId:null,pendingDeleteDate:null,
  installAvailable:false,_segGeo:null,adaptedDate:null};
let deferredInstall=null;
const lang=()=>state.prefs.language;
const t=k=>tr(lang(),k);
const reduced=()=>window.matchMedia&&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function save(){saveState(state,null,()=>toast(t('import_error')));}
function toast(msg){const el=document.getElementById('toast');
  el.textContent=msg;el.classList.add('show');
  clearTimeout(toast._h);toast._h=setTimeout(()=>el.classList.remove('show'),2600);}
function buzz(p){if(state.prefs.vibration&&navigator.vibrate)navigator.vibrate(p);}
function beep(freqs=[880,1174,1568]){
  if(!state.prefs.sound)return;
  try{const ctx=beep._c||(beep._c=new(window.AudioContext||window.webkitAudioContext)());
    if(ctx.state==='suspended')ctx.resume();
    freqs.forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();
      o.frequency.value=f;o.type='sine';g.gain.value=.16;
      o.connect(g);g.connect(ctx.destination);
      o.start(ctx.currentTime+i*.16);o.stop(ctx.currentTime+i*.16+.15);});
  }catch(e){}}
async function notify(title,body){
  if(!('Notification'in window)||Notification.permission!=='granted')return false;
  try{
    if('serviceWorker'in navigator){
      const reg=await navigator.serviceWorker.getRegistration();
      if(reg){await reg.showNotification(title,{body,
        icon:'icons/ng7-fitness-barbell-192.png',badge:'icons/ng7-fitness-barbell-192.png',
        vibrate:[120,60,120]});return true;}}
    new Notification(title,{body,icon:'icons/ng7-fitness-barbell-192.png'});return true;
  }catch(e){return false;}}
function reminderCheck(){
  const p=state.prefs;
  if(!p.notifications||!('Notification'in window)||
     Notification.permission!=='granted')return;
  const now=new Date();
  if(!p.reminderDays.includes(dowMon(now)))return;
  if(now.getHours()!==p.reminderHour||now.getMinutes()!==p.reminderMinute)return;
  try{if(localStorage.getItem('ng7_last_reminder')===todayIso())return;
    localStorage.setItem('ng7_last_reminder',todayIso());}catch(e){}
  const pd=programDay(state,dowMon(now));
  notify(t('reminder_title'),t('reminder_body')+(pd?' — '+(pd.titleEn||''):''));
}
setInterval(reminderCheck,30000);
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();deferredInstall=e;ui.installAvailable=true;
  if(state.prefs.onboarded&&(ui.view==='home'||ui.view==='profile'))render();});

/* ================= bottom menu: liquid-glass droplet =================
   Motion only: glide + stretch + settle on nearest, like the
   reference reel. Content is FITNESS sections. Tap glides from the
   droplet's current position (never centers on the finger); drag keeps
   the grab offset (no first-frame jump), tracks 1:1, touch-action
   pan-y so vertical scroll is never fought; release settles nearest
   with no rebound; drag-back is a no-op. Droplet and content share
   one 320ms timeline/easing. */
const NAV_ICONS={
  home:'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 4l8 7.5"/><path d="M6.5 9.5V20h11V9.5"/></svg>',
  workouts:'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="4" y="5.5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></svg>',
  progress:'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16h16"/><path d="m7 15 4-5 3.5 3L19 7"/></svg>',
  profile:'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8.5" r="3.8"/><path d="M5 20c1.4-3.4 4-5 7-5s5.6 1.6 7 5"/></svg>'};
const navEl=document.getElementById('bottomnav');
let navLang=null,drop={x:0,w:80},dropAnim=null,navDrag=null,
  suppressNavClickUntil=0,navBtns=[],dropEl=null;
function buildNav(){
  navLang=lang();
  navEl.innerHTML='<span class="nav-droplet" aria-hidden="true"></span>'+
    NAV_VIEWS.map(v=>`<button data-nav="${v}" aria-label="${esc(t(v))}">
      <span class="ic">${NAV_ICONS[v]}</span><span class="lbl">${esc(t(v))}</span>
      </button>`).join('');
  /* cache: markNav/paintDrop run per animation frame while gliding */
  navBtns=[...navEl.querySelectorAll('button[data-nav]')];
  dropEl=navEl.querySelector('.nav-droplet');
  refreshLens();
}
/* ---- NG7 glass refraction (لمسة NG7 glass) ----
   Real lens bending = SVG feDisplacementMap inside backdrop-filter.
   That renders in Chromium (Chrome Android + Android WebView, his
   POCO) and silently does nothing in Safari/Firefox, so it is an
   enhancement tier: html.glass-refract is added only for Chromium,
   everyone else keeps the blur/tint glass in design.css. Maps are
   generated once per size from the pill's signed-distance field:
   neutral in the flat middle, sampling bent toward the centre at
   the rim (edge refraction + slight magnification for the droplet).
   No per-frame JS: the compositor moves the transform, the filter
   re-samples the backdrop. */
const isChromium=/Chrome\/|Chromium\/|Edg\//.test(navigator.userAgent)&&
  !/OPR\//.test(navigator.userAgent);
function lensMap(w,h,bezel,maxDisp,mag){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d'),img=ctx.createImageData(w,h);
  const r=h/2,cx=w/2,cy=h/2,scale=maxDisp*2;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    /* SDF of a pill (rounded rect, radius = h/2) + its gradient */
    const px=x+.5-cx,py=y+.5-cy;
    const qx=Math.abs(px)-(cx-r),qy=Math.abs(py);
    const ax=Math.max(qx,0),ay=Math.max(qy,0);
    const outside=Math.hypot(ax,ay);
    const d=outside+Math.min(Math.max(qx,qy),0)-r; /* <0 inside */
    let nx=0,ny=0;
    if(outside>0){nx=Math.sign(px)*ax/outside;ny=Math.sign(py)*ay/outside;}
    else if(qx>qy){nx=Math.sign(px);}else{ny=Math.sign(py);}
    const t=Math.min(1,Math.max(0,-d/bezel)); /* 0 rim -> 1 flat */
    const bend=Math.pow(1-t,3)*maxDisp;
    const ox=-nx*bend-px*mag,oy=-ny*bend-py*mag;
    const i=(y*w+x)*4;
    img.data[i]=Math.round(255*(.5+ox/scale));
    img.data[i+1]=Math.round(255*(.5+oy/scale));
    img.data[i+2]=128;img.data[i+3]=255;}
  ctx.putImageData(img,0,0);
  return{url:c.toDataURL(),scale};}
let lensSize='';
function refreshLens(){
  if(!isChromium||!navEl.clientWidth)return;
  const geo=navGeo();if(!geo.length)return;
  const nw=Math.round(navEl.clientWidth),nh=Math.round(navEl.clientHeight);
  const dw=Math.round(geo[0].w),dh=nh-14;
  const key=nw+'x'+nh+'/'+dw+'x'+dh;
  if(key===lensSize)return;lensSize=key;
  const set=(mapId,dispId,m,w,h)=>{
    const fe=document.getElementById(mapId),fd=document.getElementById(dispId);
    if(!fe||!fd)return;
    fe.setAttribute('href',m.url);fe.setAttribute('width',w);
    fe.setAttribute('height',h);fd.setAttribute('scale',m.scale);};
  set('ng7-nav-map','ng7-nav-disp',lensMap(nw,nh,16,6,0),nw,nh);
  set('ng7-drop-map','ng7-drop-disp',lensMap(dw,dh,13,7,.05),dw,dh);
  document.documentElement.classList.add('glass-refract');}
const navButtons=()=>navBtns;
const navGeo=()=>navButtons().map(b=>({view:b.dataset.nav,
  x:b.offsetLeft,w:b.offsetWidth,center:b.offsetLeft+b.offsetWidth/2}));
let swell=0,swellAnim=null,lastStretch={sx:1,sy:1};
function setSwell(target,duration=190){
  if(reduced()){swell=target;paintDrop(drop.x,drop.w,
    lastStretch.sx,lastStretch.sy);return;}
  if(swellAnim)cancelAnimationFrame(swellAnim);
  const from=swell,start=performance.now();
  const step=now=>{
    const p=Math.min(1,(now-start)/duration);
    swell=from+(target-from)*easeGlide(p);
    paintDrop(drop.x,drop.w,lastStretch.sx,lastStretch.sy);
    if(p<1)swellAnim=requestAnimationFrame(step);else swellAnim=null;};
  swellAnim=requestAnimationFrame(step);}
function paintDrop(x,w,sx=1,sy=1){
  drop={x,w}; /* logical x: grab/release/settle math stays exact */
  lastStretch={sx,sy};
  const el=dropEl;if(!el)return;
  el.style.width=w+'px';
  const sw=glassSwell(swell);sx*=sw.sx;sy*=sw.sy;
  /* painted x clamped inside the track (6px CSS padding): stretch
     goes inward only, never pokes outside the frame at extremes */
  const vx=indicatorVisualX(x,w,sx,navEl.clientWidth,6);
  el.style.transform=`translateX(${vx.toFixed(2)}px) scale(${sx},${sy})`;
}
function markNav(activeView,nearView=null){
  navButtons().forEach(b=>{
    const on=b.dataset.nav===activeView;
    b.classList.toggle('on',on);
    b.classList.toggle('near',!!nearView&&b.dataset.nav===nearView&&!on);
    if(on)b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');});
}
function cancelDropAnim(){if(dropAnim){cancelAnimationFrame(dropAnim);dropAnim=null;}}
/* Glide droplet to geo[index]; content switch happens in the same
   frame (selectView) so both share the 320ms timeline. */
function glideDropTo(index,duration=320){
  const geo=navGeo();if(!geo[index])return;
  const target=tapTarget(geo,index);
  cancelDropAnim();
  if(reduced()||duration<=0){paintDrop(target.x,target.w);return;}
  const fromX=drop.x,fromW=drop.w,start=performance.now();
  const centers=geo.map(g=>g.center);let lastNear=null;
  const step=now=>{
    const p=Math.min(1,(now-start)/duration),e=easeGlide(p);
    const x=fromX+(target.x-fromX)*e;
    const w=fromW+(target.w-fromW)*e;
    const st=dropletStretch(p,target.x-fromX,false);
    paintDrop(x,w,st.sx,st.sy);
    const near=geo[nearestIndex(centers,x+w/2)];
    if(near&&near.view!==lastNear){lastNear=near.view;
      markNav(navViewFor(ui.view),near.view);}
    if(p<1)dropAnim=requestAnimationFrame(step);
    else{dropAnim=null;paintDrop(target.x,target.w,1,1);
      markNav(navViewFor(ui.view));}};
  dropAnim=requestAnimationFrame(step);
}
function positionDropInstant(){
  const geo=navGeo(),idx=NAV_VIEWS.indexOf(navViewFor(ui.view));
  if(geo[idx])paintDrop(geo[idx].x,geo[idx].w);
  markNav(navViewFor(ui.view));
}
function selectNav(view){
  const idx=NAV_VIEWS.indexOf(view);
  ui.editDay=false;
  const changed=ui.view!==view;
  ui.view=view;
  if(changed){window.scrollTo({top:0});render(false);}
  markNav(view);
  glideDropTo(idx);
}
navEl.addEventListener('pointerdown',ev=>{
  if(navDrag||ev.isPrimary===false)return;
  if(ev.pointerType==='mouse'&&ev.button!==0)return;
  const geo=navGeo();if(!geo.length)return;
  cancelDropAnim(); /* start from exactly where the droplet is now */
  const rect=navEl.getBoundingClientRect();
  const fingerX=ev.clientX-rect.left;
  navDrag={id:ev.pointerId,geo,centers:geo.map(g=>g.center),
    rectLeft:rect.left,startX:ev.clientX,
    startT:performance.now(),moved:false,
    grabOffset:drop.x-fingerX, /* kept whole drag: no jump */
    activeIndex:Math.max(0,NAV_VIEWS.indexOf(navViewFor(ui.view))),
    lastX:ev.clientX,lastT:performance.now(),velocity:0};
  try{navEl.setPointerCapture(ev.pointerId);}catch(e){}
  navEl.classList.add('dragging');setSwell(1);
});
navEl.addEventListener('pointermove',ev=>{
  const d=navDrag;if(!d||ev.pointerId!==d.id)return;
  const dx=ev.clientX-d.startX;
  if(!d.moved&&Math.abs(dx)<6)return;
  d.moved=true;ev.preventDefault();
  const now=performance.now(),dt=Math.max(1,now-d.lastT);
  d.velocity=d.velocity*.55+((ev.clientX-d.lastX)/dt)*.45;
  d.lastX=ev.clientX;d.lastT=now;
  const fingerX=ev.clientX-d.rectLeft;
  const x=dragX(d.geo,drop.w,fingerX,d.grabOffset);
  const st=reduced()?{sx:1,sy:1}
    :dropletStretch(.5,d.velocity*260,false);
  paintDrop(x,drop.w,st.sx,st.sy);
  const near=d.geo[nearestIndex(d.centers,x+drop.w/2)];
  markNav(navViewFor(ui.view),near?near.view:null);
});
function endNavDrag(ev,cancelled){
  const d=navDrag;if(!d||ev.pointerId!==d.id)return;
  navDrag=null;navEl.classList.remove('dragging');setSwell(0,260);
  suppressNavClickUntil=Date.now()+450;
  if(cancelled){markNav(navViewFor(ui.view));
    glideDropTo(d.activeIndex,220);return;}
  if(!d.moved){
    /* plain tap: glide from current position to the tapped option */
    const btn=ev.target.closest?ev.target.closest('button[data-nav]'):null;
    const fingerX=ev.clientX-d.rectLeft;
    const idx=btn?NAV_VIEWS.indexOf(btn.dataset.nav)
      :nearestIndex(d.centers,fingerX);
    if(idx===d.activeIndex&&ui.view===NAV_VIEWS[idx]){
      glideDropTo(idx,220);return;}
    selectNav(NAV_VIEWS[idx]);return;
  }
  const rel=releaseTarget(d.geo,drop.w,drop.x,d.activeIndex);
  if(rel.changed){buzz(8);selectNav(NAV_VIEWS[rel.index]);}
  else{markNav(navViewFor(ui.view));glideDropTo(d.activeIndex,240);}
}
navEl.addEventListener('pointerup',ev=>endNavDrag(ev,false));
navEl.addEventListener('pointercancel',ev=>endNavDrag(ev,true));
navEl.addEventListener('click',ev=>{
  const btn=ev.target.closest('button[data-nav]');if(!btn)return;
  if(Date.now()<suppressNavClickUntil)return;
  if(ev.detail===0)selectNav(btn.dataset.nav); /* keyboard */
});
let resizeTick=null;
window.addEventListener('resize',()=>{
  if(navDrag){navDrag=null;positionDropInstant();}
  clearTimeout(resizeTick);
  resizeTick=setTimeout(()=>{lensSize='';refreshLens();
    positionDropInstant();positionSeg();},120);});
window.addEventListener('blur',()=>{
  if(navDrag){navDrag=null;navEl.classList.remove('dragging');
    swell=0;positionDropInstant();}});

/* Progress range pill: same NG7 menu behavior as the bottom menu —
   liquid indicator, tap glides from current position, drag keeps grab
   offset and tracks 1:1, release settles nearest, no rebound. */
let segDrag=null,suppressSegClickUntil=0;
document.addEventListener('pointerdown',ev=>{
  const box=ev.target.closest?ev.target.closest('[data-pill="progress"]'):null;
  if(!box||segDrag||ev.isPrimary===false)return;
  if(ev.pointerType==='mouse'&&ev.button!==0)return;
  const pill=box.querySelector('.seg-pill');
  const buttons=[...box.querySelectorAll('button')];
  if(!pill||!buttons.length)return;
  const geo=buttons.map(b=>({view:b.dataset.value,x:b.offsetLeft,
    w:b.offsetWidth,center:b.offsetLeft+b.offsetWidth/2}));
  const rect=box.getBoundingClientRect();
  const fingerX=ev.clientX-rect.left;
  const m=pill.style.transform.match(/translateX\(([-\d.]+)px\)/);
  const curX=m?parseFloat(m[1]):geo[0].x;
  segDrag={id:ev.pointerId,box,pill,buttons,geo,
    centers:geo.map(g=>g.center),rectLeft:rect.left,
    startX:ev.clientX,moved:false,grabOffset:curX-fingerX,
    activeIndex:Math.max(0,buttons.findIndex(b=>b.classList.contains('on'))),
    width:pill.offsetWidth};
  pill.style.transition='none';
  /* No setPointerCapture here: move/up listeners are on document, and
     capture would retarget the tap's click to the box, so the button's
     data-action would never fire (tap-to-select broken). */
});
document.addEventListener('pointermove',ev=>{
  const d=segDrag;if(!d||ev.pointerId!==d.id)return;
  if(!d.moved&&Math.abs(ev.clientX-d.startX)<6)return;
  d.moved=true;ev.preventDefault();
  const x=dragX(d.geo,d.width,ev.clientX-d.rectLeft,d.grabOffset);
  const vx=indicatorVisualX(x,d.width,1,d.box.clientWidth,4);
  d.pill.style.transform=`translateX(${vx}px)`;
  const near=nearestIndex(d.centers,x+d.width/2);
  d.buttons.forEach((b,i)=>b.classList.toggle('on',i===near));
});
function endSegDrag(ev,cancelled){
  const d=segDrag;if(!d||ev.pointerId!==d.id)return;
  segDrag=null;
  if(!d.moved&&!cancelled)return; /* plain tap: click handler glides */
  suppressSegClickUntil=Date.now()+450;
  /* current visual x = transform value (pill layout x is 0-based offset) */
  const m=d.pill.style.transform.match(/translateX\(([\-0-9.]+)px\)/);
  const visualX=m?parseFloat(m[1]):d.geo[d.activeIndex].x;
  const rel=cancelled?{index:d.activeIndex,changed:false}
    :releaseTarget(d.geo,d.width,visualX,d.activeIndex);
  ui._segGeo={x:visualX,w:d.width};
  if(rel.changed){buzz(8);ui.progressRange=d.geo[rel.index].view;}
  render(false);
}
document.addEventListener('pointerup',ev=>endSegDrag(ev,false));
document.addEventListener('pointercancel',ev=>endSegDrag(ev,true));

/* progress segmented pill positioning (glide from handed-over geo) */
function positionSeg(){
  const box=document.querySelector('[data-pill="progress"]');
  if(!box)return;
  const pill=box.querySelector('.seg-pill'),btn=box.querySelector('button.on');
  if(!pill||!btn)return;
  const segX=(x,w)=>indicatorVisualX(x,w,1,box.clientWidth,4);
  if(ui._segGeo){pill.style.transition='none';
    pill.style.width=ui._segGeo.w+'px';
    pill.style.transform=`translateX(${segX(ui._segGeo.x,ui._segGeo.w)}px)`;
    ui._segGeo=null;
    requestAnimationFrame(()=>{pill.style.transition='';
      pill.style.width=btn.offsetWidth+'px';
      pill.style.transform=`translateX(${segX(btn.offsetLeft,btn.offsetWidth)}px)`;});
  }else{
    pill.style.width=btn.offsetWidth+'px';
    pill.style.transform=`translateX(${segX(btn.offsetLeft,btn.offsetWidth)}px)`;}
}

/* ================= sessions ================= */
function ensureSession(dateIso){
  let s=state.sessions[dateIso];
  if(s)return s;
  const dow=dowMon(parseIso(dateIso));
  s={date:dateIso,status:'IN_PROGRESS',startedAt:Date.now(),finishedAt:null,
    durationSec:0,runningSince:Date.now(),notes:'',
    readiness:state.readiness[dateIso]||null,
    timeBuckets:{training:0,searching:0,waiting:0,paused:0,resting:0},
    timerState:'training',timerSince:Date.now(),
    items:programItems(state,dow).map(p=>{
      const last=lastSet(state,p.exerciseId);
      const repsNum=parseInt(p.repsText)||10;
      return{exerciseId:p.exerciseId,skipped:false,waitingMachine:false,
        mode:p.mode,repsText:p.repsText,restSec:p.restSec,
        sets:Array.from({length:p.sets},()=>({
          weightKg:last&&p.mode==='reps'?last.weightKg:0,
          reps:p.mode==='reps'?(last&&last.reps?last.reps:repsNum):0,
          durationSec:(p.mode==='duration'||p.mode==='rounds')
            ?(p.durationSec||0):0,
          done:false,effort:null,warmup:false}))};})};
  state.sessions[dateIso]=s;save();return s;
}
function finishWorkout(){
  const dateIso=ui.date,s=state.sessions[dateIso];if(!s)return;
  /* PRs vs other dates only (current session must not mask itself) */
  const others={...state,sessions:Object.fromEntries(
    Object.entries(state.sessions).filter(([d])=>d!==dateIso))};
  const before=Object.fromEntries(personalRecords(others)
    .map(p=>[p.exerciseId,p]));
  const times=sessionTimes(s);
  s.timeBuckets={training:times.training,searching:times.searching,
    waiting:times.waiting,paused:times.paused,resting:times.resting};
  s.durationSec=times.training;s.runningSince=null;s.timerSince=null;
  s.timerState='done';s.status='COMPLETED';s.finishedAt=Date.now();save();
  const newPrs=[];
  s.items.forEach(i=>{const best=doneSets(i)
      .filter(x=>x.weightKg>0&&x.reps>0)
      .sort((a,b)=>b.weightKg-a.weightKg||b.reps-a.reps)[0];
    if(best&&(!before[i.exerciseId]||
       best.weightKg>before[i.exerciseId].weightKg||
       (best.weightKg===before[i.exerciseId].weightKg&&
        best.reps>before[i.exerciseId].reps)))
      newPrs.push({exerciseId:i.exerciseId,weightKg:best.weightKg,reps:best.reps});});
  const goalHit=Object.values(state.sessions)
    .filter(x=>x.status==='COMPLETED').length>=state.prefs.weeklyGoal;
  buzz([120,60,120,60,260]);beep();
  if(state.prefs.notifications)notify(t('workout_complete'),t('celebrate_text'));
  ui.view='day';render();
  openSheet(completionSheetHtml(state,s,newPrs,goalHit));
}

/* ================= sheets ================= */
const sheetRoot=document.getElementById('sheet-root');
function openSheet(html){sheetRoot.innerHTML=html;}
function closeSheet(){
  sheetRoot.innerHTML='';
  if(state.activeRest){ /* closing = skip rest */
    const r=state.activeRest;state.activeRest=null;save();
    const sess=r.date?state.sessions[r.date]:null;
    if(sess&&sess.timerState==='resting'){
      setTimerState(sess,r.prevState&&r.prevState!=='resting'
        ?r.prevState:'training');save();
      if(ui.view==='live')render();}}
}
/* ================= rest timer (timestamp, refresh-safe) ================= */
function openRest(sec,dateIso){
  const total=clamp(Math.round(num(sec,state.prefs.restDefaultSec))||
    state.prefs.restDefaultSec,5,1800);
  const sess=dateIso?state.sessions[dateIso]:null;
  let prevState=null;
  if(sess&&sess.timerState!=='resting'){
    prevState=sess.timerState;setTimerState(sess,'resting');}
  state.activeRest={total,endsAt:Date.now()+total*1000,pausedLeft:null,
    date:dateIso||'',prevState};
  save();
  openSheet(restSheetHtml(state,total,total,true));
  startTicker();
}
function paintRest(){
  const r=state.activeRest;if(!r)return;
  const numEl=document.getElementById('rest-num');
  if(!numEl)return;
  const left=restRemaining(r),label=fmtDur(left);
  if(numEl.textContent!==label)numEl.textContent=label;
  const bar=document.getElementById('rest-bar');
  if(bar){const C=2*Math.PI*84;
    bar.style.strokeDashoffset=C*(1-(r.total?left/r.total:0));}
  const btn=document.getElementById('rest-toggle');
  const btnLabel=r.pausedLeft!=null?'▶ '+t('resume'):'❚❚ '+t('pause');
  if(btn&&btn.textContent!==btnLabel)btn.textContent=btnLabel;
}
function restFinished(){
  const r=state.activeRest;state.activeRest=null;save();
  buzz([200,100,200,100,400]);beep();
  if(state.prefs.notifications)notify(t('rest_done'),t('rest_done_body'));
  toast(t('rest_done'));
  const sess=r&&r.date?state.sessions[r.date]:null;
  if(sess&&sess.timerState==='resting'){
    setTimerState(sess,r.prevState&&r.prevState!=='resting'
      ?r.prevState:'training');save();}
  sheetRoot.innerHTML='';
  if(ui.view==='live')render();
}

/* ================= boxing timer ================= */
const REMINDERS=['reminder_guard','reminder_feet','reminder_breathe',
  'reminder_jab','reminder_shoulders','reminder_hips'];
let boxingLastPhase=-1;
function boxingElapsed(){
  const bt=state.boxingTimer;if(!bt)return 0;
  return bt.accumulatedSec+(bt.paused||!bt.startedAt
    ?0:(Date.now()-bt.startedAt)/1000);
}
function boxingCfg(){return (state.boxingTimer&&state.boxingTimer.cfg)
  ||state.prefs.boxing;}
function paintBoxing(){
  const digits=document.getElementById('boxing-digits');
  if(!digits)return;
  const cfg=boxingCfg(),plan=boxingPlan(cfg);
  const at=state.boxingTimer?boxingAt(plan,boxingElapsed())
    :{kind:'ready',round:1,remaining:cfg.workSec,done:false,index:-1};
  const phaseEl=document.getElementById('boxing-phase');
  const roundEl=document.getElementById('boxing-round');
  const remEl=document.getElementById('boxing-reminder');
  const hint=document.getElementById('boxing-hint');
  const startBtn=document.getElementById('boxing-start-btn');
  const remainCeil=Math.ceil(at.remaining),digitsLabel=fmtDur(remainCeil);
  if(digits.textContent!==digitsLabel)digits.textContent=digitsLabel;
  const warn=at.kind==='work'&&at.remaining<=10&&at.remaining>0;
  digits.classList.toggle('warn',warn);
  phaseEl.className='boxing-phase'+(at.kind==='work'?' work':'')+(warn?' warn':'');
  const phaseLabel=warn?t('warning_10s')
    :at.kind==='prep'?t('get_ready')
    :at.kind==='work'?t('fight')
    :at.kind==='rest'?t('rest')
    :at.done?t('workout_complete'):t('boxing_timer');
  if(phaseEl.textContent!==phaseLabel)phaseEl.textContent=phaseLabel;
  const roundLabel=t('round')+' '+Math.min(at.round,plan.rounds)+
    ' / '+plan.rounds;
  if(roundEl.textContent!==roundLabel)roundEl.textContent=roundLabel;
  if(remEl){const remLabel=t(REMINDERS[
    Math.abs(at.index)%REMINDERS.length]);
    if(remEl.textContent!==remLabel)remEl.textContent=remLabel;}
  if(hint){const hintLabel=state.boxingTimer
    ?(state.boxingTimer.paused?t('tap_resume'):t('tap_pause')):'';
    if(hint.textContent!==hintLabel)hint.textContent=hintLabel;}
  if(startBtn){const startLabel=state.boxingTimer
    ?(state.boxingTimer.paused?'▶ '+t('resume'):'❚❚ '+t('pause'))
    :'▶ '+t('start');
    if(startBtn.textContent!==startLabel)startBtn.textContent=startLabel;}
  if(state.boxingTimer&&!state.boxingTimer.paused){
    if(at.index!==boxingLastPhase&&boxingLastPhase!==-1){
      if(at.kind==='work'){buzz([160,60,160]);beep([1174]);}
      else if(at.kind==='rest'){buzz(120);beep([659]);}
      else if(at.done){buzz([200,100,200,100,400]);beep();}
    }
    boxingLastPhase=at.index;
    if(warn&&state.boxingTimer.warnedPhase!==at.index){
      state.boxingTimer.warnedPhase=at.index;save();
      buzz([80,60,80]);beep([880,880]);}
    if(at.done&&!paintBoxing._done){paintBoxing._done=true;
      finishBoxing(true);}
    if(!at.done)paintBoxing._done=false;
  }
}
function startBoxing(){
  if(state.boxingTimer&&state.boxingTimer.paused){
    state.boxingTimer.paused=false;
    state.boxingTimer.startedAt=Date.now();save();paintBoxing();
    startTicker();return;}
  if(state.boxingTimer)return;
  boxingLastPhase=-1;paintBoxing._done=false;
  state.boxingTimer={startedAt:Date.now(),accumulatedSec:0,paused:false,
    date:ui.date||todayIso(),cfg:{...state.prefs.boxing},warnedPhase:-1};
  save();paintBoxing();startTicker();
}
function pauseBoxing(){
  const bt=state.boxingTimer;if(!bt||bt.paused)return;
  bt.accumulatedSec=boxingElapsed();bt.paused=true;bt.startedAt=null;
  save();paintBoxing();
}
function finishBoxing(auto=false){
  const bt=state.boxingTimer;
  const plan=boxingPlan(boxingCfg());
  const at=bt?boxingAt(plan,boxingElapsed()):{roundsDone:0};
  const roundsDone=at.roundsDone;
  const dateIso=(bt&&bt.date)||ui.date||todayIso();
  state.boxingTimer=null;boxingLastPhase=-1;save();
  if(roundsDone>0){
    const s=ensureSession(dateIso);
    let item=s.items.find(i=>i.exerciseId==='shadow_boxing');
    if(!item){item={exerciseId:'shadow_boxing',skipped:false,
      waitingMachine:false,mode:'rounds',repsText:'2 min',restSec:60,sets:[]};
      s.items.push(item);}
    while(item.sets.length<roundsDone)
      item.sets.push({weightKg:0,reps:0,durationSec:plan.workSec,
        done:false,effort:null,warmup:false});
    item.sets.forEach((x,i)=>{if(i<roundsDone){
      x.done=true;x.durationSec=plan.workSec;}});
    save();
    toast(t('rounds_done')+': '+roundsDone+' / '+plan.rounds);
    buzz([120,60,200]);
    if(s.status!=='COMPLETED'){ui.view='live';ui.date=dateIso;render();return;}
  }else if(!auto)toast(t('rounds_done')+': 0');
  paintBoxing();
}

/* ================= render ================= */
function render(animateNav=true){
  document.documentElement.lang=lang();
  document.documentElement.dir=dirOf(lang());
  const app=document.getElementById('app');
  if(!state.prefs.onboarded){
    if(!ui.ob)ui.ob={name:state.prefs.name,language:state.prefs.language,
      units:state.prefs.units,experience:state.prefs.experience,
      goal:state.prefs.goal};
    app.innerHTML=viewOnboarding(state,ui);
    navEl.hidden=true;return;
  }
  const navWasHidden=navEl.hidden,navLangChanged=navLang!==lang();
  navEl.hidden=false;
  if(navLangChanged)buildNav();
  if(navWasHidden)refreshLens(); /* first show: real size known now */
  if(navWasHidden||navLangChanged)positionDropInstant();
  app.innerHTML=(VIEWS[ui.view]||VIEWS.home)(state,ui);
  positionSeg();
  if(animateNav){
    const idx=NAV_VIEWS.indexOf(navViewFor(ui.view));
    markNav(navViewFor(ui.view));
    glideDropTo(idx,320);
  }
  paintBoxing();paintRest();
  startTicker();
}
function go(view,opts={}){
  Object.assign(ui,{view,...opts});
  window.scrollTo({top:0});render();
}

/* one rAF ticker for live clock / rest / boxing; pauses when hidden
   and stops entirely when nothing is ticking (idle home/profile must
   not wake the CPU 60-120x/s). render()/openRest()/startBoxing()
   restart it via startTicker(). */
let tickRaf=null,lastPaintedSec=-1;
const needsTick=()=>ui.view==='live'||!!state.activeRest||
  (ui.view==='boxing'&&!!state.boxingTimer&&!state.boxingTimer.paused);
function ticker(){
  tickRaf=null;
  if(document.hidden||!needsTick())return;
  const sec=Math.floor(Date.now()/250);
  if(sec!==lastPaintedSec){
    lastPaintedSec=sec;
    if(ui.view==='live'){
      const s=state.sessions[ui.date];
      if(s){const times=sessionTimes(s);
        const set=(id,v)=>{const el=document.getElementById(id);
          if(el&&el.textContent!==fmtDur(v))el.textContent=fmtDur(v);};
        set('live-clock',times.training);set('t-total',times.total);
        set('t-searching',times.searching);set('t-waiting',times.waiting);}}
    if(state.activeRest){
      if(restRemaining(state.activeRest)<=0&&
         state.activeRest.pausedLeft==null)restFinished();
      else paintRest();}
    if(ui.view==='boxing')paintBoxing();
  }
  tickRaf=requestAnimationFrame(ticker);
}
function startTicker(){if(!tickRaf&&!document.hidden&&needsTick())
  tickRaf=requestAnimationFrame(ticker);}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){if(tickRaf)cancelAnimationFrame(tickRaf);tickRaf=null;}
  else{lastPaintedSec=-1;startTicker();paintRest();paintBoxing();}});

/* ================= actions (delegation, bound once) ================= */
const fromDisplay=v=>state.prefs.units==='lb'
  ?Math.round(num(v)/2.20462*100)/100:num(v);
document.addEventListener('click',async ev=>{
  const el=ev.target.closest('[data-action]');
  if(state.prefs.haptics&&ev.target.closest('button')&&navigator.vibrate)
    navigator.vibrate(6);
  if(!el)return;
  const a=el.dataset.action,d=el.dataset;
  const dateIso=ui.date||todayIso();
  const sess=()=>state.sessions[dateIso];
  switch(a){
    case 'nav':
      if(NAV_VIEWS.includes(d.view))selectNav(d.view);
      else go(d.view);
      break;
    case 'open-day':ui.editDay=false;go('day',{date:d.date});break;
    case 'week':ui.weekOffset+=Number(d.dir);render(false);break;
    case 'open-exercise':
      if(d.id===ui.exerciseId&&ui.view==='exercise')break;
      go('exercise',{exerciseId:d.id,from:d.from||ui.view,
        date:d.date||ui.date});break;
    case 'back-exercise':
      if(ui.from==='day'||ui.from==='live')go(ui.from,{date:ui.date});
      else go(ui.from||'home');break;
    case 'fav':{const e=exerciseById(state,d.id);
      if(e){e.favorite=!e.favorite;save();render(false);}break;}
    case 'group-filter':ui.groupFilter=d.value;render(false);break;
    case 'fav-filter':ui.favOnly=!ui.favOnly;render(false);break;
    case 'history-all':ui.historyShowAll=true;render(false);break;
    case 'toggle-edit':ui.editDay=!ui.editDay;render(false);break;
    case 'day-type':{const pd=programDay(state,dowMon(parseIso(dateIso)));
      if(pd){pd.type=d.value;save();render(false);}break;}
    case 'pe-move':{const items=programItems(state,dowMon(parseIso(dateIso)));
      const i=items.findIndex(p=>p.id===d.id),j=i+Number(d.dir);
      if(i>=0&&j>=0&&j<items.length){
        const tmp=items[i].sortOrder;
        items[i].sortOrder=items[j].sortOrder;items[j].sortOrder=tmp;
        save();render(false);}break;}
    case 'pe-remove':
      state.programExercises=state.programExercises.filter(p=>p.id!==d.id);
      save();render(false);break;
    case 'pe-add':ui.pickerFor={mode:'add',dow:dowMon(parseIso(dateIso))};
      openSheet(pickerSheetHtml(state,'add',pickerListHtml(state,'')));break;
    case 'pe-replace':ui.pickerFor={mode:'replace',peId:d.id,
        dow:dowMon(parseIso(dateIso))};
      openSheet(pickerSheetHtml(state,'replace',pickerListHtml(state,'')));break;
    case 'pick':{
      const dow=ui.pickerFor?ui.pickerFor.dow:dowMon(parseIso(dateIso));
      if(ui.pickerFor&&ui.pickerFor.mode==='replace'){
        const p=state.programExercises.find(x=>x.id===ui.pickerFor.peId);
        if(p){const e=exerciseById(state,d.id);p.exerciseId=d.id;
          p.mode=e?e.mode:'reps';}
      }else{
        const items=programItems(state,dow);
        const max=Math.max(-1,...items.map(p=>p.sortOrder));
        const e=exerciseById(state,d.id);
        state.programExercises.push({id:'pe'+Date.now(),dayOfWeek:dow,
          exerciseId:d.id,sets:3,repsText:'10',restSec:90,
          mode:e?e.mode:'reps',durationSec:0,sortOrder:max+1});}
      save();closeSheet();render(false);break;}
    case 'custom-exercise':ui.customEditId=null;
      ui.customAddToDay=ui.view==='day'&&ui.editDay;
      openSheet(customSheetHtml(state));break;
    case 'custom-edit':{ui.customEditId=d.id;ui.customAddToDay=false;
      openSheet(customSheetHtml(state,exerciseById(state,d.id)));break;}
    case 'custom-save':{
      const en=document.getElementById('ce-en').value.trim();
      const ar=document.getElementById('ce-ar').value.trim();
      const fr=document.getElementById('ce-fr').value.trim();
      if(!en&&!ar&&!fr){toast(t('name_required'));break;}
      const equip=document.getElementById('ce-equip').value.trim();
      const how=document.getElementById('ce-how').value.trim();
      const group=document.getElementById('ce-group').value;
      if(ui.customEditId){
        const e=exerciseById(state,ui.customEditId);
        if(e){Object.assign(e,{nameEn:en||ar||fr,nameAr:ar||en||fr,
          nameFr:fr||en||ar,muscleGroup:group,
          equipmentEn:equip,equipmentAr:equip,equipmentFr:equip,
          instructionsEn:how,instructionsAr:how,instructionsFr:how});}
      }else{
        const e={id:'custom_'+Date.now(),nameEn:en||ar||fr,
          nameAr:ar||en||fr,nameFr:fr||en||ar,muscleGroup:group,mode:'reps',
          musclesEn:group,musclesAr:group,musclesFr:group,
          equipmentEn:equip,equipmentAr:equip,equipmentFr:equip,
          instructionsEn:how,instructionsAr:how,instructionsFr:how,
          mistakesEn:'',mistakesAr:'',mistakesFr:'',
          safetyEn:t('safety_generic'),safetyAr:t('safety_generic'),
          safetyFr:t('safety_generic'),startEn:'',startAr:'',startFr:'',
          endEn:'',endAr:'',endFr:'',breathingEn:'',breathingAr:'',
          breathingFr:'',beginnerEn:'',beginnerAr:'',beginnerFr:'',
          alternatives:[],restSec:60,isTendon:false,isCustom:true,
          favorite:false};
        state.exercises.push(e);
        if(ui.customAddToDay){
          const dow=dowMon(parseIso(dateIso));
          const max=Math.max(-1,...programItems(state,dow)
            .map(p=>p.sortOrder));
          state.programExercises.push({id:'pe'+Date.now(),dayOfWeek:dow,
            exerciseId:e.id,sets:3,repsText:'10',restSec:90,mode:'reps',
            durationSec:0,sortOrder:max+1});}}
      save();closeSheet();render(false);toast(t('saved'));break;}
    case 'delete-custom':ui.pendingDeleteId=d.id;
      openSheet(confirmSheetHtml(state,t('delete_exercise'),
        t('delete_data_text'),'delete-custom-do'));break;
    case 'delete-custom-do':
      state.exercises=state.exercises.filter(e=>e.id!==ui.pendingDeleteId);
      state.programExercises=state.programExercises
        .filter(p=>p.exerciseId!==ui.pendingDeleteId);
      save();closeSheet();toast(t('deleted'));go('library');break;
    case 'reset-plan':
      openSheet(confirmSheetHtml(state,t('reset_plan'),
        t('reset_plan_text'),'reset-plan-do',false));break;
    case 'reset-plan-do':
      state.programDays=JSON.parse(JSON.stringify(PROGRAM_DAYS));
      state.programExercises=JSON.parse(JSON.stringify(PROGRAM_EXERCISES));
      save();closeSheet();render(false);toast(t('saved'));break;
    case 'start-live':ensureSession(d.date);ui.readinessSkipped=false;
      ui.readinessDraft={};go('live',{date:d.date});break;
    case 'reopen-session':{const s=state.sessions[d.date];if(!s)break;
      s.status='IN_PROGRESS';s.finishedAt=null;
      setTimerState(s,'paused');
      save();go('live',{date:d.date});break;}
    case 'delete-session':ui.pendingDeleteDate=d.date;
      openSheet(confirmSheetHtml(state,t('delete_session'),
        t('delete_data_text'),'delete-session-do'));break;
    case 'delete-session-do':
      delete state.sessions[ui.pendingDeleteDate];
      save();closeSheet();toast(t('deleted'));render(false);break;
    case 'timer-state':{const s=sess();if(!s)break;
      setTimerState(s,d.state);save();buzz(16);render(false);break;}
    case 'item-searching':{const s=sess();if(!s)break;
      setTimerState(s,'searching');save();render(false);break;}
    case 'item-busy':{const s=sess();if(!s)break;
      ui.sheetItem=Number(d.item);
      setTimerState(s,'waiting');save();render(false);
      openSheet(busySheetHtml(state,
        exerciseById(state,s.items[ui.sheetItem].exerciseId)));break;}
    case 'busy-next':{const s=sess();if(!s||ui.sheetItem==null)break;
      const item=s.items[ui.sheetItem];
      item.waitingMachine=true;
      s.items.splice(ui.sheetItem,1);s.items.push(item);
      setTimerState(s,'training');save();closeSheet();render(false);
      toast(t('moved_to_end'));break;}
    case 'alternatives-open':{const s=sess();if(!s)break;
      if(d.item!==undefined)ui.sheetItem=Number(d.item);
      const item=s.items[ui.sheetItem];if(!item)break;
      const e=exerciseById(state,item.exerciseId);
      const named=(e.alternatives||[]).map(id=>exerciseById(state,id))
        .filter(Boolean);
      const inSess=new Set(s.items.map(i=>i.exerciseId));
      const sameGroup=state.exercises.filter(x=>x.id!==e.id&&!inSess.has(x.id)&&
        x.muscleGroup===e.muscleGroup&&!named.some(n=>n.id===x.id));
      openSheet(alternativesSheetHtml(state,e,[...named.filter(n=>!inSess.has(n.id)),...sameGroup]));
      break;}
    case 'swap-exercise':{const s=sess();if(!s||ui.sheetItem==null)break;
      const item=s.items[ui.sheetItem],last=lastSet(state,d.id);
      const e=exerciseById(state,d.id);
      item.exerciseId=d.id;item.waitingMachine=false;item.skipped=false;
      item.mode=e?e.mode:'reps';
      item.sets=item.sets.filter(x=>!x.warmup).map(x=>({
        weightKg:last&&item.mode==='reps'?last.weightKg:0,
        reps:last?last.reps:x.reps,
        durationSec:last?last.durationSec||0:x.durationSec||0,
        done:false,effort:null,warmup:false}));
      setTimerState(s,'training');save();closeSheet();render(false);
      toast(t('swapped_to')+' '+exName(state,e));break;}
    case 'apply-suggestion':{const s=sess();if(!s)break;
      s.items[Number(d.item)].sets.forEach(x=>{
        if(!x.done&&!x.warmup)x.weightKg=clampWeight(d.weight);});
      save();render(false);break;}
    case 'set-effort':{const s=sess();if(!s)break;
      const x=s.items[Number(d.item)].sets[Number(d.set)];
      x.effort=x.effort===d.value?null:d.value;save();render(false);break;}
    case 'warmup-open':{const s=sess();if(!s)break;
      ui.sheetItem=Number(d.item);
      const item=s.items[ui.sheetItem];
      const working=Math.max(0,...item.sets.filter(x=>!x.warmup)
        .map(x=>x.weightKg));
      openSheet(warmupSheetHtml(state,
        exerciseById(state,item.exerciseId),warmupRamp(working)));break;}
    case 'warmup-apply':{const s=sess();if(!s||ui.sheetItem==null)break;
      const item=s.items[ui.sheetItem];
      const working=Math.max(0,...item.sets.filter(x=>!x.warmup)
        .map(x=>x.weightKg));
      const ramp=warmupRamp(working).map(x=>({weightKg:x.weightKg,
        reps:x.reps,durationSec:0,done:false,effort:null,warmup:true}));
      item.sets=[...ramp,...item.sets.filter(x=>!x.warmup)];
      save();closeSheet();render(false);toast(t('warmup_added'));break;}
    case 'plate-open':{const s=sess();if(!s)break;
      ui.sheetItem=Number(d.item);
      const item=s.items[ui.sheetItem];
      const target=Math.max(20,...item.sets.map(x=>x.weightKg));
      openSheet(plateSheetHtml(state,target,plateCalc(target,20)));break;}
    case 'readiness':{
      const rDate=d.date||dateIso;
      ui.readinessDraft[d.field]=Number(d.value);
      el.parentElement.querySelectorAll('.chip')
        .forEach(c=>c.classList.toggle('on',c===el));
      const dr=ui.readinessDraft;
      if(dr.sleep&&dr.fatigue&&dr.soreness){
        state.readiness[rDate]={...dr};
        const s=state.sessions[rDate];
        if(s)s.readiness={...dr};
        ui.readinessDraft={};save();render(false);}
      break;}
    case 'readiness-skip':ui.readinessSkipped=true;render(false);break;
    case 'adapt-load':case 'adapt-sets':case 'adapt-keep':{
      if(a!=='adapt-keep'){
        const s=ensureSession(dateIso);
        s.items.forEach(item=>{
          if(a==='adapt-load')item.sets.forEach(x=>{
            if(!x.done&&!x.warmup&&x.weightKg>0)
              x.weightKg=Math.round(x.weightKg*.9*2)/2;});
          else{
            const idx=item.sets.map((x,i)=>[x,i])
              .filter(([x])=>!x.done&&!x.warmup).pop();
            if(idx&&item.sets.filter(x=>!x.warmup).length>1)
              item.sets.splice(idx[1],1);}});
        save();}
      ui.adaptedDate=dateIso;toast(t('adapt_applied'));render(false);break;}
    case 'step':{const s=sess();if(!s)break;
      const x=s.items[Number(d.item)]?.sets[Number(d.set)];if(!x)break;
      const delta=Number(d.delta);
      if(d.kind==='weight')x.weightKg=clampWeight(x.weightKg+
        (state.prefs.units==='lb'?delta/2.20462:delta));
      else if(d.kind==='reps')x.reps=clampReps(x.reps+delta);
      else x.durationSec=clampDuration(x.durationSec+delta);
      save();
      const input=el.parentElement.querySelector('input');
      if(input)input.value=d.kind==='weight'
        ?(x.weightKg?toDisplay(state,x.weightKg):'')
        :d.kind==='reps'?(x.reps||''):(x.durationSec||'');
      break;}
    case 'set-done':{const s=sess();if(!s)break;
      const item=s.items[Number(d.item)];
      const x=item?.sets[Number(d.set)];if(!x)break;
      x.done=!x.done;save();render(false);
      if(x.done){buzz(28);
        if(state.prefs.autoRest&&!x.warmup)
          openRest(item.restSec||state.prefs.restDefaultSec,dateIso);}
      break;}
    case 'set-add':{const s=sess(),item=s?.items[Number(d.item)];
      if(!item)break;
      const last=item.sets[item.sets.length-1];
      item.sets.push({weightKg:last?last.weightKg:0,
        reps:last?last.reps:10,durationSec:last?last.durationSec||0:0,
        done:false,effort:null,warmup:false});
      save();render(false);break;}
    case 'set-remove':{const s=sess(),item=s?.items[Number(d.item)];
      if(!item)break;
      if(item.sets.length>1)item.sets.splice(Number(d.set),1);
      save();render(false);break;}
    case 'item-skip':{const s=sess(),item=s?.items[Number(d.item)];
      if(!item)break;
      item.skipped=!item.skipped;save();render(false);break;}
    case 'rest-open':openRest(Number(d.sec),dateIso);break;
    case 'rest-preset':openRest(Number(d.sec),
      state.activeRest?state.activeRest.date:dateIso);break;
    case 'rest-add30':{const r=state.activeRest;if(!r)break;
      r.total=clamp(r.total+30,5,1800);
      if(r.pausedLeft!=null)r.pausedLeft=clamp(r.pausedLeft+30,0,1800);
      else r.endsAt+=30000;
      save();paintRest();break;}
    case 'rest-custom-set':{
      const v=Number(document.getElementById('rest-custom').value);
      if(v>=5)openRest(v,state.activeRest?state.activeRest.date:dateIso);
      break;}
    case 'rest-toggle':{const r=state.activeRest;if(!r)break;
      if(r.pausedLeft!=null){r.endsAt=Date.now()+r.pausedLeft*1000;
        r.pausedLeft=null;}
      else r.pausedLeft=restRemaining(r);
      save();paintRest();break;}
    case 'rest-reset':{const r=state.activeRest;
      openRest(r?r.total:state.prefs.restDefaultSec,
        r?r.date:dateIso);break;}
    case 'boxing-open':go('boxing',{date:d.date||ui.date});break;
    case 'boxing-toggle':
    case 'boxing-start':
      if(state.boxingTimer&&!state.boxingTimer.paused)pauseBoxing();
      else startBoxing();
      break;
    case 'boxing-reset':state.boxingTimer=null;boxingLastPhase=-1;
      save();paintBoxing();break;
    case 'boxing-finish':finishBoxing(false);break;
    case 'boxing-cfg':{
      const key=d.key,delta=Number(d.delta);
      const limits={rounds:[1,30],workSec:[10,3600],
        restSec:[0,3600],prepSec:[0,600]};
      state.prefs.boxing[key]=clamp(state.prefs.boxing[key]+delta,
        limits[key][0],limits[key][1]);
      save();render(false);break;}
    case 'finish-open':
      openSheet(confirmSheetHtml(state,t('finish_workout'),
        t('finish_text'),'finish-do',false));break;
    case 'finish-do':sheetRoot.innerHTML='';finishWorkout();break;
    case 'range':{if(Date.now()<suppressSegClickUntil)break;
      const box=document.querySelector('[data-pill="progress"]');
      const pill=box?box.querySelector('.seg-pill'):null;
      if(pill)ui._segGeo={x:pill.offsetLeft,w:pill.offsetWidth};
      ui.progressRange=d.value;render(false);break;}
    case 'pr-select':ui.prExercise=d.id;render(false);break;
    case 'ob-set':{
      const nameEl=document.getElementById('ob-name');
      if(nameEl)ui.ob.name=nameEl.value;
      ui.ob[d.field]=d.value;
      if(d.field==='language'){state.prefs.language=d.value;save();}
      render(false);break;}
    case 'ob-finish':{
      const name=document.getElementById('ob-name').value.trim();
      Object.assign(state.prefs,ui.ob,{name,onboarded:true});
      save();ui.ob=null;go('home');toast(t('welcome_text'));break;}
    case 'pref-set':{
      let v=d.value;
      if(d.field==='weeklyGoal'||d.field==='restDefaultSec')v=Number(v);
      state.prefs[d.field]=v;save();render(false);break;}
    case 'reminder-day':{
      const day=Number(d.day),arr=state.prefs.reminderDays;
      state.prefs.reminderDays=arr.includes(day)
        ?arr.filter(x=>x!==day):[...arr,day].sort();
      save();render(false);break;}
    case 'notif-enable':{
      if(!('Notification'in window)){toast(t('notif_unsupported'));break;}
      const perm=await Notification.requestPermission();
      if(perm==='granted'){state.prefs.notifications=true;save();
        notify(t('reminder_title'),t('test_notification_body'));}
      render(false);break;}
    case 'notif-test':{
      if(!('Notification'in window)){toast(t('notif_unsupported'));break;}
      if(Notification.permission!=='granted'){
        const perm=await Notification.requestPermission();
        if(perm!=='granted'){toast(t('notif_denied'));render(false);break;}
        state.prefs.notifications=true;save();}
      const ok=await notify(t('reminder_title'),t('test_notification_body'));
      toast(ok?t('test_sent'):t('notif_denied'));render(false);break;}
    case 'install':{
      if(deferredInstall){deferredInstall.prompt();
        const choice=await deferredInstall.userChoice;
        if(choice.outcome==='accepted'){
          deferredInstall=null;ui.installAvailable=false;}
        render(false);}
      break;}
    case 'export':{
      const blob=new Blob([exportState(state)],{type:'application/json'});
      const aEl=document.createElement('a');
      aEl.href=URL.createObjectURL(blob);
      aEl.download='ng7-fitness-backup-'+todayIso()+'.json';
      aEl.click();setTimeout(()=>URL.revokeObjectURL(aEl.href),4000);
      toast(t('exported'));break;}
    case 'delete-open':
      openSheet(confirmSheetHtml(state,t('delete_data'),
        t('delete_data_text'),'delete-do'));break;
    case 'delete-do':
      try{localStorage.removeItem(LS_KEY);
        localStorage.removeItem('ng7_last_reminder');}catch(e){}
      state=seedState();save();
      Object.assign(ui,{search:'',weekOffset:0,date:null,ob:null,
        groupFilter:'All',favOnly:false,readinessSkipped:false});
      sheetRoot.innerHTML='';go('home');toast(t('deleted'));break;
    case 'sheet-close':closeSheet();break;
    case 'sheet-back':if(ev.target===el&&!(state.activeRest&&ev.clientY>window.innerHeight-120))closeSheet();break;
  }
});
document.addEventListener('change',async ev=>{
  const el=ev.target.closest('[data-bind]');if(!el)return;
  const b=el.dataset.bind,d=el.dataset,dateIso=ui.date||todayIso();
  const pd=()=>programDay(state,dowMon(parseIso(dateIso)));
  switch(b){
    case 'day-title-en':if(pd()){pd().titleEn=el.value;save();}break;
    case 'day-title-ar':if(pd()){pd().titleAr=el.value;save();}break;
    case 'day-title-fr':if(pd()){pd().titleFr=el.value;save();}break;
    case 'pe-sets':{const p=state.programExercises.find(x=>x.id===d.id);
      if(p){p.sets=clamp(Math.round(num(el.value,3))||3,1,20);save();}break;}
    case 'pe-reps':{const p=state.programExercises.find(x=>x.id===d.id);
      if(p){p.repsText=el.value.trim().slice(0,24)||'10';save();}break;}
    case 'pe-rest':{const p=state.programExercises.find(x=>x.id===d.id);
      if(p){p.restSec=clamp(Math.round(num(el.value)),0,1800);save();}break;}
    case 'pe-duration':{const p=state.programExercises.find(x=>x.id===d.id);
      if(p){p.durationSec=clampDuration(el.value);save();}break;}
    case 'set-weight':case 'set-reps':case 'set-duration':{
      const s=state.sessions[dateIso];
      const x=s?.items[Number(d.item)]?.sets[Number(d.set)];
      if(!x)break;
      if(b==='set-weight'){x.weightKg=clampWeight(fromDisplay(el.value));
        el.value=toDisplay(state,x.weightKg);}
      else if(b==='set-reps'){x.reps=clampReps(el.value);el.value=x.reps;}
      else{x.durationSec=clampDuration(el.value);el.value=x.durationSec;}
      save();break;}
    case 'session-notes':{const s=state.sessions[dateIso];
      if(s){s.notes=el.value.slice(0,2000);save();}break;}
    case 'pref-name':state.prefs.name=el.value.trim().slice(0,80);
      save();render(false);break;
    case 'pref-bool':{
      state.prefs[d.key]=el.checked;save();
      if(d.key==='notifications'&&el.checked&&'Notification'in window&&
         Notification.permission==='default'){
        const perm=await Notification.requestPermission();
        if(perm!=='granted'){state.prefs.notifications=false;save();
          toast(t('notif_denied'));}
      }
      render(false);break;}
    case 'reminder-time':{
      const[h,m]=el.value.split(':').map(Number);
      if(!isNaN(h)){state.prefs.reminderHour=clamp(h,0,23);
        state.prefs.reminderMinute=clamp(m||0,0,59);save();}
      break;}
    case 'import-file':{
      const file=el.files&&el.files[0];if(!file)break;
      try{
        const parsed=JSON.parse(await file.text());
        const imported=importState(parsed);
        if(!imported)throw new Error('bad backup');
        state=imported;save();toast(t('import_done'));go('home');
      }catch(e){toast(t('import_error'));}
      break;}
  }
});
document.addEventListener('input',ev=>{
  const el=ev.target;
  if(el.id==='lib-search'){
    ui.search=el.value;
    const pos=el.selectionStart;
    render(false);
    const n=document.getElementById('lib-search');
    if(n){n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}}
  }else if(el.id==='pick-search'){
    const list=document.getElementById('pick-list');
    if(list)list.innerHTML=pickerListHtml(state,el.value);
  }else if(el.id==='plate-target'||el.id==='plate-bar'){
    const tv=fromDisplay(document.getElementById('plate-target').value);
    const bv=fromDisplay(document.getElementById('plate-bar').value)||20;
    document.getElementById('plate-result').innerHTML=
      plateResultHtml(state,plateCalc(tv,bv));
  }
});
/* keyboard: Escape closes sheet; library card / boxing activation */
document.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'&&sheetRoot.innerHTML)closeSheet();
  if((ev.key==='Enter'||ev.key===' ')&&
     ev.target.classList&&ev.target.classList.contains('libcard')){
    ev.preventDefault();ev.target.click();}
  if((ev.key==='Enter'||ev.key===' ')&&ev.target.id==='boxing-stage'){
    ev.preventDefault();
    if(state.boxingTimer&&!state.boxingTimer.paused)pauseBoxing();
    else startBoxing();}
});

/* ================= entry animation (open only) ================= */
function setupEntry(){
  const entry=document.getElementById('entry');
  if(!entry)return;
  if(state.prefs.entryAnimation===false||reduced()){
    document.documentElement.dataset.entry='off';
    entry.remove();return;
  }
  document.body.classList.add('entry-running');
  let done=false;
  const finish=skip=>{
    if(done)return;done=true;
    if(skip)document.documentElement.classList.add('entry-skip');
    setTimeout(()=>{
      entry.remove();
      document.body.classList.remove('entry-running');
      document.documentElement.classList.remove('entry-skip');
    },skip?190:0);
  };
  entry.addEventListener('pointerdown',()=>finish(true),{once:true});
  setTimeout(()=>finish(false),1120);
}

/* ================= boot ================= */
setupEntry();
buildNav();
render(false);
positionDropInstant();
startTicker();
reminderCheck();
/* interrupted rest timer survives refresh */
if(state.activeRest){
  if(restRemaining(state.activeRest)>0||state.activeRest.pausedLeft!=null)
    openSheet(restSheetHtml(state,state.activeRest.total,
      restRemaining(state.activeRest),
      state.activeRest.pausedLeft==null));
  else{state.activeRest=null;save();}
}
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){
  window.addEventListener('load',()=>{
    const hadController=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js')
      .then(reg=>{if(reg&&reg.update)reg.update().catch(()=>{});})
      .catch(()=>{});
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      /* never reload mid-workout: the update applies next open */
      const live=Object.values(state.sessions)
        .some(s=>s.status==='IN_PROGRESS');
      if(hadController&&!live&&
         !sessionStorage.getItem('ng7_sw_reloaded')){
        sessionStorage.setItem('ng7_sw_reloaded','1');location.reload();}
    });
  });
}
