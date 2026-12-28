/* NG7 FITNESS rebuild — views. Pure render functions (state, ui) -> HTML.
   All interaction is data-action / data-bind handled once in app.js
   (event delegation, no per-render listeners). */
import{IMAGES,GROUPS}from'./data.js';
import{t as tr,DAY_NAMES,DAY_SHORT,suffixOf}from'./i18n.js';
import{programItems,programDay,exerciseById,dayStatus,completionPct,
  weekProgress,weekDates,sessionTimes,statsFor,personalRecords,
  weightHistory,lastSet,smartSuggestion,sessionVolume,sessionSetCount,
  sessionComparison,readinessBand,fmtDur,todayIso,parseIso,dowMon,
  addDays,isoOf,doneSets}from'./domain.js';

export const esc=s=>String(s??'').replace(/[&<>"]/g,
  c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const L=S=>S.prefs.language;
const t=(S,k)=>tr(L(S),k);
const field=(S,e,base)=>e[base+suffixOf(L(S))]||e[base+'En']||e[base+'Ar']||'';
export const exName=(S,e)=>field(S,e,'name');
const exSub=(S,e)=>L(S)==='en'?(e.nameAr||''):(e.nameEn||'');
const dayTitle=(S,d)=>d?field(S,d,'title'):'';
const dayGoal=(S,d)=>d?field(S,d,'goal'):'';
export const setsLbl=p=>p.sets+' × '+p.repsText;
const groupName=(S,g)=>{const k='group_'+String(g).toLowerCase();
  const v=t(S,k);return v===k?g:v;};
export const videoUrl=e=>'https://www.youtube.com/results?search_query='+
  encodeURIComponent(e.nameEn+' proper form').replace(/%20/g,'+');
export const toDisplay=(S,kg)=>S.prefs.units==='lb'?Math.round(kg*2.20462*2)/2:kg;
export const unitLbl=S=>t(S,S.prefs.units==='lb'?'lb':'kg');
const fmtDate=(S,iso)=>parseIso(iso).toLocaleDateString(
  {ar:'ar',fr:'fr-FR',en:'en-GB'}[L(S)]||'en-GB',
  {weekday:'long',day:'numeric',month:'long',year:'numeric'});
const fmtShort=(S,iso)=>parseIso(iso).toLocaleDateString(
  {ar:'ar',fr:'fr-FR',en:'en-GB'}[L(S)]||'en-GB',{day:'numeric',month:'short'});
const fmtDurLong=(S,sec)=>{const m=Math.round(sec/60);
  return m>=60?Math.floor(m/60)+'h '+(m%60)+'m':m+' '+t(S,'minutes_short');};
/* Realistic session estimate: 10 min warm-up on strength days (the
   Saturday treadmill is the warm-up) + ~1 min per set + rest between
   sets + machine setup/searching transitions. A guide, never a
   requirement: finish whenever the exercises are done. */
function estMinutes(S,dow){
  const items=programItems(S,dow);
  if(!items.length)return 0;
  const strength=items.some(p=>p.mode==='reps'||p.mode==='side');
  const sec=(strength?600:0)+items.reduce((a,p)=>{
    const work=p.mode==='duration'||p.mode==='rounds'?(p.durationSec||60)
      :p.mode==='side'?120:60;
    return a+(strength?150:60)+p.sets*work
      +Math.max(0,p.sets-1)*p.restSec;},0);
  return Math.max(10,Math.round(sec/60/5)*5);}
function targetPill(S,dow){
  const pd=programDay(S,dow);
  if(!pd||!pd.targetMin||!pd.targetMax)return'';
  return `<span class="pill">${esc(t(S,'target_duration'))} ${pd.targetMin}–${pd.targetMax} ${esc(t(S,'minutes_short'))}</span>`;}

/* ---------- brand mark: symmetric barbell (v13) ----------
   Large electric-blue plate + smaller grey plate each side, white bar
   protruding past both ends. Replaces the ascending-bars mark that
   read as an audio recorder. Same geometry as
   barbell SVG / launcher icon, minus the NG7 wordmark (brand text sits
   beside it in-app). */
export function markSvg(size=26){
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true">
    <rect x="3" y="21.5" width="42" height="5" rx="2.5" fill="#f4f6f8"/>
    <rect x="7" y="15.5" width="4.5" height="17" rx="2" fill="#aeb9c6"/>
    <rect x="36.5" y="15.5" width="4.5" height="17" rx="2" fill="#aeb9c6"/>
    <rect x="13" y="10" width="6" height="28" rx="2.5" fill="#2f7bff"/>
    <rect x="29" y="10" width="6" height="28" rx="2.5" fill="#2f7bff"/>
  </svg>`;
}
function header(S,title,sub){
  const initial=(S.prefs.name||'').trim().charAt(0).toUpperCase();
  return `<div class="brand"><div class="mark">${markSvg(26)}</div>
    <div class="who grow"><h1>${esc(title)}</h1>
    ${sub?`<div class="sub">${esc(sub)}</div>`:''}</div>
    <div class="avatar" aria-hidden="true">${initial?esc(initial):markSvg(24)}</div></div>`;
}
function backHeader(S,title,action='nav',extra=''){
  return `<div class="row" style="margin-bottom:16px">
    <button class="iconbtn flip-rtl" data-action="${action}" data-view="home"
      aria-label="${esc(t(S,'back'))}">‹</button>
    <h1 class="grow" style="font-size:22px">${esc(title)}</h1>${extra}</div>`;
}
const statusPill=(S,dateIso)=>{
  const st=dayStatus(S,dateIso);
  const cls=st==='completed'?'green':st==='in_progress'?'blue':
    st==='missed'?'amber':'';
  return `<span class="pill ${cls}"><span class="dot ${cls||'grey'}"></span>${esc(t(S,st))}</span>`;};

/* ---------- exercise imagery: verified licensed, honest fallback ---------- */
export function fallbackArt(e){
  /* Original geometric illustration (machine frame + seat) — never a
     wrong photo. Used for the 3 exercises with no licensed image and
     any custom exercise without one. */
  return `<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
    <rect x="14" y="10" width="6" height="52" rx="3" fill="#2f7bff"/>
    <rect x="64" y="10" width="6" height="52" rx="3" fill="rgba(244,246,248,.5)"/>
    <rect x="14" y="16" width="56" height="6" rx="3" fill="rgba(244,246,248,.75)"/>
    <rect x="30" y="44" width="24" height="7" rx="3.5" fill="#f4f6f8"/>
    <rect x="39" y="51" width="6" height="15" rx="3" fill="rgba(244,246,248,.5)"/>
    <rect x="10" y="68" width="64" height="5" rx="2.5" fill="rgba(244,246,248,.3)"/>
    <circle cx="42" cy="32" r="7" fill="none" stroke="#2f7bff" stroke-width="3.5"/>
  </svg>`;
}
export function exThumb(S,e){
  const img=IMAGES[e.id];
  if(!img)return `<span class="exthumb noimg"><span class="fallback">${fallbackArt(e)}</span></span>`;
  return `<span class="exthumb"><img src="${esc(img.img)}" alt="${esc(exName(S,e))}"
    loading="lazy" decoding="async"
    onerror="this.parentElement.classList.add('noimg');this.remove()">
    <span class="fallback">${fallbackArt(e)}</span></span>`;
}
function exerciseRow(S,p,dateIso){
  const e=exerciseById(S,p.exerciseId);if(!e)return'';
  return `<button class="exrow" data-action="open-exercise" data-id="${esc(e.id)}"
      data-from="day" data-date="${dateIso}">
    ${exThumb(S,e)}
    <span class="grow"><strong>${esc(exName(S,e))}</strong><br>
      <span class="muted small">${esc(setsLbl(p))} · ${esc(groupName(S,e.muscleGroup))}</span></span>
    <span class="chev">›</span></button>`;
}
function weekStrip(S,offset=0){
  const dates=weekDates(offset),today=todayIso();
  return `<div class="weekstrip" role="list">${dates.map((d,i)=>{
    const st=dayStatus(S,d),pd=programDay(S,i+1);
    const state=st==='completed'?`<span class="state done">✓</span>`
      :st==='in_progress'?`<span class="state live">●</span>`
      :(pd&&pd.type==='REST')?`<span class="state">${esc(t(S,'rest'))}</span>`
      :`<span class="state">·</span>`;
    return `<button class="daycell ${d===today?'today':''} ${pd&&pd.type==='REST'?'rest':''}"
      role="listitem" data-action="open-day" data-date="${d}"
      aria-label="${esc(fmtDate(S,d))} — ${esc(t(S,st))}">
      <span class="dow">${esc(DAY_SHORT[L(S)][i])}</span>
      <span class="dnum">${parseIso(d).getDate()}</span>${state}</button>`;}).join('')}
  </div>`;
}
function readinessCard(S,dateIso,compact=false,adapted=false){
  const r=S.readiness[dateIso];
  if(r){
    const band=readinessBand(r);
    return `<div class="card"><div class="row between">
      <h3 style="margin:0">${esc(t(S,'readiness'))}</h3>
      <span class="band ${band}">${esc(t(S,'readiness_'+band))}</span></div>
      <p class="muted small" style="margin:8px 0 0">${esc(t(S,'readiness_note_'+band))}</p>
      ${band==='ease'&&!compact&&!adapted?`<div class="chiprow" style="margin-top:12px">
        <button class="chip" data-action="adapt-load">${esc(t(S,'adapt_load'))}</button>
        <button class="chip" data-action="adapt-sets">${esc(t(S,'adapt_sets'))}</button>
        <button class="chip" data-action="adapt-keep">${esc(t(S,'adapt_keep'))}</button>
      </div>`:''}</div>`;
  }
  const row=(f,label,opts)=>`<div class="readyrow"><span class="lbl">${esc(label)}</span>
    <div class="chiprow">${opts.map(([v,l])=>
      `<button class="chip" data-action="readiness" data-field="${f}"
        data-value="${v}" data-date="${dateIso}">${esc(l)}</button>`).join('')}</div></div>`;
  return `<div class="card"><h3>${esc(t(S,'readiness'))}</h3>
    <p class="muted small">${esc(t(S,'readiness_how'))}</p>
    ${row('sleep',t(S,'sleep'),[[1,t(S,'lvl_low')],[2,t(S,'lvl_ok')],[3,t(S,'lvl_great')]])}
    ${row('fatigue',t(S,'fatigue'),[[1,t(S,'lvl_low')],[2,t(S,'lvl_ok')],[3,t(S,'lvl_fresh')]])}
    ${row('soreness',t(S,'soreness'),[[1,t(S,'lvl_sore')],[2,t(S,'lvl_ok')],[3,t(S,'lvl_fresh')]])}
    <button class="btn ghost small" data-action="readiness-skip">${esc(t(S,'skip_readiness'))}</button>
  </div>`;
}

/* ---------- onboarding ---------- */
export function viewOnboarding(S,ui){
  const ob=ui.ob;
  const chips=(f,opts)=>`<div class="chiprow">${opts.map(([v,l])=>
    `<button class="chip ${ob[f]===v?'on':''}" aria-pressed="${ob[f]===v}"
      data-action="ob-set" data-field="${f}" data-value="${v}">${esc(l)}</button>`).join('')}</div>`;
  return `<div class="view onboard">
    <div style="text-align:center"><div class="mark">${markSvg(46)}</div>
      <h1>NG7 FITNESS</h1>
      <p class="muted" style="margin-top:6px">${esc(t(S,'tagline'))}</p>
      <p class="small">${esc(t(S,'welcome_desc'))}</p></div>
    <div class="card">
      <label class="field"><span>${esc(t(S,'your_name'))}</span>
        <input type="text" id="ob-name" value="${esc(ob.name)}"
          placeholder="${esc(t(S,'name_placeholder'))}" autocomplete="name"></label>
      <div class="field"><span>${esc(t(S,'language'))}</span>
        ${chips('language',[['ar','العربية'],['en','English'],['fr','Français']])}</div>
      <div class="field"><span>${esc(t(S,'units'))}</span>
        ${chips('units',[['kg',t(S,'kg')],['lb',t(S,'lb')]])}</div>
      <div class="field"><span>${esc(t(S,'experience'))}</span>
        ${chips('experience',[['beginner',t(S,'beginner')],
          ['intermediate',t(S,'intermediate')],['advanced',t(S,'advanced')]])}</div>
      <div class="field"><span>${esc(t(S,'primary_goal'))}</span>
        ${chips('goal',[['strength',t(S,'goal_strength')],
          ['muscle',t(S,'goal_muscle')],['boxing',t(S,'goal_boxing')],
          ['general',t(S,'goal_general')]])}</div>
      <button class="btn" data-action="ob-finish">${esc(t(S,'get_started'))}</button>
      <p class="tiny muted" style="text-align:center;margin-top:12px">
        ${esc(t(S,'no_account'))} ${esc(t(S,'offline_ready'))}</p>
    </div></div>`;
}

/* ---------- home ---------- */
export function viewHome(S,ui){
  const today=todayIso(),dow=dowMon(new Date()),pd=programDay(S,dow);
  const items=programItems(S,dow),sess=S.sessions[today];
  const wp=weekProgress(S,0),st=statsFor(S,'week'),all=statsFor(S,'all');
  const isRest=pd&&pd.type==='REST';
  const name=S.prefs.name;
  const inProgress=Object.values(S.sessions)
    .filter(s=>s.status==='IN_PROGRESS'&&s.date!==today)
    .sort((a,b)=>b.date.localeCompare(a.date))[0];
  let next=null;
  if(isRest||sess?.status==='COMPLETED'){
    for(let i=1;i<=7;i++){const d=addDays(new Date(),i),dw=dowMon(d);
      const p=programDay(S,dw);
      if(p&&p.type!=='REST'&&programItems(S,dw).length){
        next={date:isoOf(d),pd:p,dow:dw};break;}}
  }
  const prs=personalRecords(S);
  const hist=prs.length?weightHistory(S,prs[0].exerciseId):[];
  return `<div class="view">
    ${header(S,t(S,'hello')+(name?', '+name:''),fmtDate(S,today))}
    ${ui.installAvailable?`<div class="banner"><div class="grow">
      <strong>${esc(t(S,'install_app'))}</strong>
      <div class="muted small">NG7 FITNESS · ${esc(t(S,'offline_ready'))}</div></div>
      <button class="btn small" data-action="install">${esc(t(S,'install_app'))}</button></div>`:''}
    ${inProgress?`<div class="banner"><div class="grow">
      <strong>${esc(t(S,'resume_banner'))}</strong>
      <div class="muted small">${esc(fmtShort(S,inProgress.date))} ·
        ${esc(dayTitle(S,programDay(S,dowMon(parseIso(inProgress.date)))))}</div></div>
      <button class="btn small" data-action="start-live" data-date="${inProgress.date}">
        ${esc(t(S,'continue_workout'))}</button></div>`:''}
    <section class="hero ${isRest?'rest':''}">
      <div class="kicker">${esc(t(S,'todays_plan'))} · ${esc(DAY_NAMES[L(S)][dow-1])}</div>
      <h2>${esc(isRest?t(S,'rest_today'):dayTitle(S,pd))}</h2>
      ${pd&&dayGoal(S,pd)?`<p class="muted">${esc(dayGoal(S,pd))}</p>`:''}
      ${isRest?`<p>${esc(t(S,'rest_day_text'))}</p>
        ${next?`<p class="muted small">${esc(t(S,'next_workout'))}:
          <strong>${esc(DAY_NAMES[L(S)][next.dow-1])} — ${esc(dayTitle(S,next.pd))}</strong>
          (${esc(fmtShort(S,next.date))})</p>`:''}
        <button class="btn ghost" data-action="open-day" data-date="${today}">
          ${esc(t(S,'view_day'))}</button>`
      :`<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:14px">
          ${statusPill(S,today)}
          <span class="pill">${items.length} ${esc(t(S,'exercises'))}</span>
          <span class="pill">~${estMinutes(S,dow)} ${esc(t(S,'minutes_short'))}</span>
          ${targetPill(S,dow)}
          <span class="pill tabular">${completionPct(S,today)}%</span></div>
        <div class="progressbar" style="margin-bottom:16px">
          <div style="width:${completionPct(S,today)}%"></div></div>
        ${sess?.status==='COMPLETED'
          ?`<button class="btn ghost" data-action="open-day" data-date="${today}">
              ${esc(t(S,'view_day'))}</button>`
          :`<button class="btn" data-action="start-live" data-date="${today}">
              ${esc(sess?t(S,'continue_workout'):t(S,'start_workout'))}</button>
            <button class="btn ghost" style="margin-top:10px"
              data-action="open-day" data-date="${today}">${esc(t(S,'view_day'))}</button>`}`}
    </section>
    <div class="card"><div class="row between">
      <h3 style="margin:0">${esc(t(S,'week_strip'))}</h3>
      <span class="muted small tabular">${wp.done}/${wp.planned} ·
        ${esc(t(S,'weekly_goal'))} ${S.prefs.weeklyGoal}</span></div>
      <div style="margin-top:14px">${weekStrip(S,0)}</div></div>
    ${ui.readinessSkipped?'':readinessCard(S,today,true)}
    <div class="statgrid">
      <div class="stat"><div class="num">${st.done}</div>
        <div class="lbl">${esc(t(S,'sessions_week'))}</div></div>
      <div class="stat"><div class="num">${esc(fmtDurLong(S,st.duration))}</div>
        <div class="lbl">${esc(t(S,'training_time'))}</div></div>
      <div class="stat"><div class="num">${st.sets}</div>
        <div class="lbl">${esc(t(S,'sets_done'))}</div></div>
    </div>
    <div class="card" style="margin-top:14px">
      <h3>${esc(t(S,'progress_insights'))}</h3>
      ${hist.length>=2?lineChart(S,hist)
        :`<div class="empty"><p>${esc(t(S,'no_data_yet'))}</p>
           <p class="small">${esc(t(S,'motivation_1'))}</p></div>`}
      ${all.done?`<p class="muted small" style="margin-top:10px">${all.done}
        ${esc(t(S,'total_sessions'))} · ${all.sets} ${esc(t(S,'sets_done'))} ·
        ${Math.round(all.volume)} ${unitLbl(S)} ${esc(t(S,'total_volume'))}</p>`:''}
    </div>
    <button class="exrow" data-action="nav" data-view="workouts">
      <span class="grow"><strong>${esc(t(S,'program_title'))}</strong><br>
      <span class="muted small">${esc(t(S,'program_sub'))}</span></span>
      <span class="chev">›</span></button>
    <button class="exrow" data-action="nav" data-view="library">
      <span class="grow"><strong>${esc(t(S,'library'))}</strong><br>
      <span class="muted small">${S.exercises.length} ${esc(t(S,'exercises'))} ·
        ${esc(t(S,'library_sub'))}</span></span><span class="chev">›</span></button>
    <button class="exrow" data-action="boxing-open">
      <span class="grow"><strong>${esc(t(S,'boxing_timer'))}</strong><br>
      <span class="muted small">${S.prefs.boxing.rounds} ×
        ${fmtDur(S.prefs.boxing.workSec)} · ${esc(t(S,'boxing_sub'))}</span></span>
      <span class="chev">›</span></button>
  </div>`;
}

/* ---------- workouts / week ---------- */
export function viewWorkouts(S,ui){
  const dates=weekDates(ui.weekOffset),wp=weekProgress(S,ui.weekOffset);
  return `<div class="view">
    ${header(S,t(S,'workouts'),t(S,'program_sub'))}
    <div class="card">
      <div class="row between">
        <button class="iconbtn flip-rtl" data-action="week" data-dir="-1"
          aria-label="${esc(t(S,'previous_week'))}">‹</button>
        <strong class="tabular">${esc(fmtShort(S,dates[0]))} – ${esc(fmtShort(S,dates[6]))}</strong>
        <button class="iconbtn flip-rtl" data-action="week" data-dir="1"
          aria-label="${esc(t(S,'next_week'))}">›</button></div>
      <div style="margin-top:14px">${weekStrip(S,ui.weekOffset)}</div>
      <div class="progressbar" style="margin-top:14px"><div style="width:${wp.pct}%"></div></div>
      <p class="muted small" style="margin-top:8px">${wp.pct}% · ${wp.done}/${wp.planned}
        ${esc(t(S,'workouts_completed'))}</p>
    </div>
    ${dates.map((d,i)=>{const pd=programDay(S,i+1),items=programItems(S,i+1);
      return `<button class="exrow" data-action="open-day" data-date="${d}">
        <span class="grow"><strong>${esc(DAY_NAMES[L(S)][i])} — ${esc(dayTitle(S,pd))}</strong><br>
        <span class="muted small">${esc(fmtShort(S,d))} · ${items.length}
          ${esc(t(S,'exercises'))}${items.length?' · ~'+estMinutes(S,i+1)+' '+esc(t(S,'minutes_short')):''}${pd&&pd.targetMin?' · '+esc(t(S,'target_duration'))+' '+pd.targetMin+'–'+pd.targetMax:''}
          · ${completionPct(S,d)}%</span></span>
        ${statusPill(S,d)}<span class="chev">›</span></button>`;}).join('')}
    <button class="exrow" data-action="nav" data-view="library">
      <span class="grow"><strong>${esc(t(S,'library'))}</strong><br>
      <span class="muted small">${esc(t(S,'library_sub'))}</span></span>
      <span class="chev">›</span></button>
  </div>`;
}

/* ---------- day detail + program editing ---------- */
export function viewDay(S,ui){
  const dateIso=ui.date||todayIso(),dow=dowMon(parseIso(dateIso));
  const pd=programDay(S,dow),items=programItems(S,dow),s=S.sessions[dateIso];
  let body='';
  if(ui.editDay){
    body=`<p class="muted small">${esc(t(S,'edit_plan_hint'))}</p>
    <div class="card">
      <label class="field"><span>${esc(t(S,'day_name_en'))}</span>
        <input type="text" data-bind="day-title-en" value="${esc(pd.titleEn)}"></label>
      <label class="field"><span>${esc(t(S,'day_name_ar'))}</span>
        <input type="text" data-bind="day-title-ar" value="${esc(pd.titleAr)}"></label>
      <label class="field"><span>${esc(t(S,'day_name_fr'))}</span>
        <input type="text" data-bind="day-title-fr" value="${esc(pd.titleFr||'')}"></label>
      <div class="field" style="margin:0"><span>${esc(t(S,'day_type'))}</span>
        <div class="chiprow">${['WORKOUT','RECOVERY','OPTIONAL','REST'].map(v=>
          `<button class="chip ${pd.type===v?'on':''}" data-action="day-type"
            data-value="${v}">${esc(t(S,v.toLowerCase()))}</button>`).join('')}</div></div>
    </div>
    ${items.map((p,i)=>{const e=exerciseById(S,p.exerciseId);if(!e)return'';
      return `<div class="card" style="padding:14px">
        <div class="row">${exThumb(S,e)}
          <strong class="grow">${esc(exName(S,e))}</strong>
          <button class="iconbtn" aria-label="${esc(t(S,'move_up'))}"
            data-action="pe-move" data-id="${esc(p.id)}" data-dir="-1" ${i===0?'disabled':''}>↑</button>
          <button class="iconbtn" aria-label="${esc(t(S,'move_down'))}"
            data-action="pe-move" data-id="${esc(p.id)}" data-dir="1"
            ${i===items.length-1?'disabled':''}>↓</button></div>
        <div class="row" style="margin-top:12px;align-items:flex-end">
          <label class="field grow" style="margin:0"><span>${esc(t(S,'sets'))}</span>
            <input type="number" min="1" max="20" data-bind="pe-sets"
              data-id="${esc(p.id)}" value="${p.sets}"></label>
          <label class="field grow" style="margin:0"><span>${esc(t(S,'reps'))}</span>
            <input type="text" data-bind="pe-reps" data-id="${esc(p.id)}"
              value="${esc(p.repsText)}"></label>
          <label class="field grow" style="margin:0"><span>${esc(t(S,'rest_seconds'))}</span>
            <input type="number" min="0" step="15" data-bind="pe-rest"
              data-id="${esc(p.id)}" value="${p.restSec}"></label>
          ${(p.mode==='duration'||p.mode==='rounds')
            ?`<label class="field grow" style="margin:0"><span>${esc(t(S,'duration'))} (${esc(t(S,'seconds_short'))})</span>
              <input type="number" min="0" step="30" data-bind="pe-duration"
                data-id="${esc(p.id)}" value="${p.durationSec||0}"></label>`:''}
        </div>
        <div class="row" style="margin-top:12px">
          <button class="btn ghost small grow" data-action="pe-replace"
            data-id="${esc(p.id)}">${esc(t(S,'replace'))}</button>
          <button class="btn ghost small grow" data-action="pe-remove"
            data-id="${esc(p.id)}">${esc(t(S,'remove'))}</button>
        </div></div>`;}).join('')}
    <button class="btn" data-action="pe-add">${esc(t(S,'add_exercise'))}</button>
    <button class="btn ghost" style="margin-top:10px"
      data-action="custom-exercise">${esc(t(S,'create_custom'))}</button>
    <button class="btn ghost" style="margin-top:10px"
      data-action="reset-plan">${esc(t(S,'reset_plan'))}</button>`;
  }else{
    const isRest=pd.type==='REST';
    body=`<section class="hero ${isRest?'rest':''}">
      <div class="kicker">${esc(DAY_NAMES[L(S)][dow-1])} · ${esc(fmtShort(S,dateIso))}</div>
      <h2>${esc(dayTitle(S,pd))}</h2>
      ${dayGoal(S,pd)?`<p class="muted">${esc(dayGoal(S,pd))}</p>`:''}
      <div class="row" style="gap:8px;flex-wrap:wrap">
        ${statusPill(S,dateIso)}
        <span class="pill">${items.length} ${esc(t(S,'exercises'))}</span>
        ${items.length?`<span class="pill">~${estMinutes(S,dow)} ${esc(t(S,'minutes_short'))}</span>${targetPill(S,dow)}`:''}
        <span class="pill tabular">${completionPct(S,dateIso)}%</span></div>
      <div class="progressbar" style="margin-top:14px">
        <div style="width:${completionPct(S,dateIso)}%"></div></div>
    </section>
    ${items.map(p=>exerciseRow(S,p,dateIso)).join('')||
      `<div class="card empty"><p>${esc(t(S,'rest_day_text'))}</p></div>`}
    ${s&&s.status==='COMPLETED'?`<div class="card">
      <h3>${esc(t(S,'summary'))} · ${esc(t(S,'time_breakdown'))}</h3>
      ${timeBreakdown(S,s)}
      <p class="muted small" style="margin-top:10px">${sessionSetCount(s)}
        ${esc(t(S,'sets_done'))} · ${Math.round(sessionVolume(s))} ${unitLbl(S)}
        ${esc(t(S,'total_volume'))}</p>
      ${s.notes?`<p class="muted small">${esc(s.notes)}</p>`:''}
      <div class="row" style="margin-top:12px;flex-wrap:wrap">
        <button class="btn ghost small grow" data-action="reopen-session"
          data-date="${dateIso}">${esc(t(S,'reopen_edit'))}</button>
        <button class="btn danger small grow" data-action="delete-session"
          data-date="${dateIso}">${esc(t(S,'delete_session'))}</button></div>
    </div>`:''}
    ${pd.type!=='REST'&&!(s&&s.status==='COMPLETED')
      ?`<button class="btn" data-action="start-live" data-date="${dateIso}">
          ${esc(s&&s.status==='IN_PROGRESS'?t(S,'continue_workout'):t(S,'start_workout'))}</button>`:''}`;
  }
  return `<div class="view">
    <div class="row" style="margin-bottom:16px">
      <button class="iconbtn flip-rtl" data-action="nav" data-view="workouts"
        aria-label="${esc(t(S,'back'))}">‹</button>
      <h1 class="grow" style="font-size:22px">${esc(dayTitle(S,pd))}</h1>
      <button class="btn ghost small" data-action="toggle-edit">
        ${esc(ui.editDay?t(S,'done'):t(S,'edit'))}</button></div>
    ${body}</div>`;
}
export function timeBreakdown(S,s){
  const b=sessionTimes(s);
  const cell=(v,l)=>`<div class="stat"><div class="num">${fmtDur(v)}</div>
    <div class="lbl">${esc(l)}</div></div>`;
  return `<div class="timegrid" style="grid-template-columns:repeat(4,1fr)">
    ${cell(b.training,t(S,'training_time_lbl'))}${cell(b.searching,t(S,'searching_time'))}
    ${cell(b.waiting,t(S,'waiting_time'))}${cell(b.total,t(S,'total_time'))}</div>`;
}

/* ---------- library ---------- */
export function viewLibrary(S,ui){
  const q=ui.search.trim().toLowerCase();
  const groups=['All',...GROUPS.filter(g=>S.exercises.some(e=>e.muscleGroup===g))];
  const list=S.exercises.filter(e=>
    (!q||e.nameEn.toLowerCase().includes(q)||e.nameAr.includes(q)||
      (e.nameFr||'').toLowerCase().includes(q)||
      e.muscleGroup.toLowerCase().includes(q))&&
    (ui.groupFilter==='All'||e.muscleGroup===ui.groupFilter)&&
    (!ui.favOnly||e.favorite));
  return `<div class="view">
    ${backHeader(S,t(S,'library'),'nav',
      `<button class="btn ghost small" data-action="custom-exercise"
        aria-label="${esc(t(S,'create_custom'))}">+ ${esc(t(S,'add'))}</button>`)}
    <p class="muted small" style="margin-top:-8px">${esc(t(S,'library_sub'))}</p>
    <label class="field"><input type="search" id="lib-search"
      placeholder="${esc(t(S,'search'))}" value="${esc(ui.search)}"
      aria-label="${esc(t(S,'search'))}"></label>
    <div class="chiprow" style="margin-bottom:14px">
      <button class="chip ${ui.favOnly?'on':''}" data-action="fav-filter"
        aria-pressed="${ui.favOnly}">★ ${esc(t(S,'favorites'))}</button>
      ${groups.map(g=>`<button class="chip ${ui.groupFilter===g?'on':''}"
        data-action="group-filter" data-value="${g}"
        aria-pressed="${ui.groupFilter===g}">
        ${esc(g==='All'?t(S,'all_groups'):groupName(S,g))}</button>`).join('')}
    </div>
    ${list.length?`<div class="libgrid">${list.map(e=>{
      const img=IMAGES[e.id];
      return `<div class="libcard" role="button" tabindex="0"
          data-action="open-exercise" data-id="${esc(e.id)}" data-from="library">
        <div class="pic ${img?'':'noimg'}">
          ${img?`<img src="${esc(img.img)}" alt="${esc(exName(S,e))}" loading="lazy"
            decoding="async"
            onerror="this.parentElement.classList.add('noimg');this.remove()">`:''}
          <span class="fallback">${fallbackArt(e)}</span>
          <button class="favstar ${e.favorite?'on':''}" data-action="fav"
            data-id="${esc(e.id)}" aria-label="${esc(t(S,'favorite'))}">
            ${e.favorite?'★':'☆'}</button></div>
        <div class="meta"><strong>${esc(exName(S,e))}</strong>
          <span class="muted small">${esc(groupName(S,e.muscleGroup))} ·
            ${esc(field(S,e,'equipment'))}${e.isCustom?' · '+esc(t(S,'custom_badge')):''}</span>
        </div></div>`;}).join('')}</div>`
    :`<div class="card empty"><p>${esc(t(S,'no_results'))}</p></div>`}
  </div>`;
}

/* ---------- exercise detail ---------- */
export function viewExercise(S,ui){
  const e=exerciseById(S,ui.exerciseId);
  if(!e)return viewHome(S,ui);
  const dow=ui.date?dowMon(parseIso(ui.date)):dowMon(new Date());
  const p=programItems(S,dow).find(x=>x.exerciseId===e.id);
  const last=lastSet(S,e.id);
  const img=IMAGES[e.id];
  const sec=(title,body)=>body?`<div class="card"><h3>${esc(title)}</h3>
    <p class="steps" style="margin:0">${esc(body)}</p></div>`:'';
  const alts=(e.alternatives||[]).map(id=>exerciseById(S,id)).filter(Boolean);
  const variant=img&&img.variant?img.variant[L(S)]||img.variant.en:'';
  return `<div class="view">
    <div class="row" style="margin-bottom:16px">
      <button class="iconbtn flip-rtl" data-action="back-exercise"
        aria-label="${esc(t(S,'back'))}">‹</button>
      <h1 class="grow" style="font-size:21px">${esc(exName(S,e))}</h1>
      <button class="iconbtn ${e.favorite?'fav':''}" data-action="fav"
        data-id="${esc(e.id)}" aria-label="${esc(t(S,'favorite'))}">
        ${e.favorite?'★':'☆'}</button></div>
    <div class="card">
      ${img&&img.img2?`<div class="expair">
          <figure><div class="frame"><img src="${esc(img.img)}"
            alt="${esc(exName(S,e))} — ${esc(t(S,'image_start'))}" loading="lazy"
            decoding="async" onerror="this.remove()"></div>
            <figcaption>${esc(t(S,'image_start'))}</figcaption></figure>
          <figure><div class="frame"><img src="${esc(img.img2)}"
            alt="${esc(exName(S,e))} — ${esc(t(S,'image_end'))}" loading="lazy"
            decoding="async" onerror="this.remove()"></div>
            <figcaption>${esc(t(S,'image_end'))}</figcaption></figure></div>`
        :img?`<div class="exhero"><img src="${esc(img.img)}" alt="${esc(exName(S,e))}"
            loading="lazy" decoding="async"
            onerror="this.parentElement.classList.add('noimg');this.remove()">
            <span class="fallback">${fallbackArt(e)}</span></div>`
        :`<div class="exhero noimg"><span class="fallback">${fallbackArt(e)}</span></div>
          <p class="tiny muted">${esc(t(S,'no_licensed_image'))}</p>`}
      ${exSub(S,e)?`<p class="muted">${esc(exSub(S,e))}</p>`:''}
      ${variant?`<p class="small" style="color:var(--amber)">${esc(variant)}</p>`:''}
      ${img?`<p class="tiny faint">${esc(img.credit)} · ${esc(img.license)}</p>`:''}
      <dl class="kv" style="margin-top:12px">
        <dt>${esc(t(S,'target_muscles'))}</dt><dd>${esc(field(S,e,'muscles'))}</dd>
        <dt>${esc(t(S,'equipment'))}</dt><dd>${esc(field(S,e,'equipment'))}</dd>
        ${p?`<dt>${esc(t(S,'sets_reps'))}</dt><dd class="tabular">${esc(setsLbl(p))}</dd>
             <dt>${esc(t(S,'rest_between'))}</dt><dd class="tabular">${p.restSec}s</dd>`:''}
        ${last&&last.weightKg?`<dt>${esc(t(S,'previous'))}</dt>
          <dd class="tabular">${toDisplay(S,last.weightKg)} ${unitLbl(S)} × ${last.reps}</dd>`:''}
      </dl>
      <a class="btn" style="margin-top:16px" href="${videoUrl(e)}"
        target="_blank" rel="noopener">▶ ${esc(t(S,'watch_video'))}</a>
      <p class="tiny muted" style="text-align:center;margin-top:8px">
        ${esc(t(S,'open_video_note'))}</p>
      ${e.id==='shadow_boxing'?`<button class="btn ghost" style="margin-top:10px"
        data-action="boxing-open">${esc(t(S,'open_boxing'))}</button>`:''}
    </div>
    <div class="grid2">
      <div>${sec(t(S,'start_position'),field(S,e,'start'))}
           ${sec(t(S,'how_to'),field(S,e,'instructions'))}</div>
      <div>${sec(t(S,'end_position'),field(S,e,'end'))}
           ${sec(t(S,'breathing'),field(S,e,'breathing'))}
           ${sec(t(S,'beginner_tip'),field(S,e,'beginner'))}</div>
    </div>
    ${sec(t(S,'common_mistakes'),field(S,e,'mistakes'))}
    ${sec(t(S,'safety'),field(S,e,'safety'))}
    ${alts.length?`<h2>${esc(t(S,'alternatives'))}</h2>
      ${alts.map(a=>`<button class="exrow" data-action="open-exercise"
          data-id="${esc(a.id)}" data-from="${esc(ui.from||'library')}"
          data-date="${esc(ui.date||'')}">
        ${exThumb(S,a)}<span class="grow"><strong>${esc(exName(S,a))}</strong><br>
        <span class="muted small">${esc(field(S,a,'equipment'))}</span></span>
        <span class="chev">›</span></button>`).join('')}`:''}
    ${e.isCustom?`<div class="row" style="margin-top:14px">
      <button class="btn ghost grow" data-action="custom-edit"
        data-id="${esc(e.id)}">${esc(t(S,'edit_exercise'))}</button>
      <button class="btn danger grow" data-action="delete-custom"
        data-id="${esc(e.id)}">${esc(t(S,'delete_exercise'))}</button></div>`:''}
  </div>`;
}

/* ---------- live workout ---------- */
export function viewLive(S,ui){
  const dateIso=ui.date||todayIso(),s=S.sessions[dateIso];
  if(!s||s.status==='COMPLETED')return viewDay(S,ui);
  const dow=dowMon(parseIso(dateIso)),pd=programDay(S,dow);
  const pct=completionPct(S,dateIso),times=sessionTimes(s);
  const st=s.timerState||'training';
  const remaining=s.items.filter(i=>!i.skipped&&i.sets.some(x=>!x.done&&!x.warmup));
  const lastWaiting=remaining.length>0&&remaining.every(i=>i.waitingMachine);
  const stateBtn=(state,label)=>`<button class="btn ghost small ${st===state?'active':''}"
    data-action="timer-state" data-state="${state}">${esc(label)}</button>`;
  const resumeLabel=st==='searching'?t(S,'found_it')
    :st==='waiting'?t(S,'machine_free'):t(S,'resume');
  const items=s.items.map((item,ii)=>{
    const e=exerciseById(S,item.exerciseId);if(!e)return'';
    const p=programItems(S,dow).find(x=>x.exerciseId===e.id);
    const mode=item.mode||(p?p.mode:e.mode)||'reps';
    const prevSets=(()=>{const dates=Object.keys(S.sessions)
        .filter(d=>d!==dateIso).sort().reverse();
      for(const d of dates){const it=S.sessions[d].items
          .find(i=>i.exerciseId===e.id);
        if(it){const dn=doneSets(it);if(dn.length)return dn;}}
      return null;})();
    const sug=!item.skipped&&mode==='reps'
      ?smartSuggestion(S,e.id,p?p.repsText:item.repsText,dateIso):null;
    const sugText=sug?(sug.kind==='weight'
      ?t(S,'suggest_add_weight').replace('{w}',toDisplay(S,sug.addKg))
        .replace('{u}',unitLbl(S))
      :t(S,sug.kind==='rep'?'suggest_add_rep':'suggest_repeat')):'';
    let workNum=0;
    const rows=item.sets.map((x,si)=>{
      if(!x.warmup)workNum++;
      const prev=prevSets&&!x.warmup?prevSets[workNum-1]:null;
      const stepper=(kind,value,delta,label)=>`<span class="stepper">
        <button data-action="step" data-kind="${kind}" data-item="${ii}"
          data-set="${si}" data-delta="${-delta}" aria-label="− ${esc(label)}">−</button>
        <input type="number" inputmode="decimal" min="0" aria-label="${esc(label)}"
          data-bind="set-${kind}" data-item="${ii}" data-set="${si}"
          value="${value}" placeholder="${esc(label)}">
        <button data-action="step" data-kind="${kind}" data-item="${ii}"
          data-set="${si}" data-delta="${delta}" aria-label="+ ${esc(label)}">+</button>
      </span>`;
      const main=mode==='duration'
        ?stepper('duration',x.durationSec||'',30,t(S,'seconds_short'))
        :mode==='rounds'
        ?`<span class="muted small" style="text-align:center">
            ${esc(t(S,'round'))} ${workNum} · ${fmtDur(x.durationSec||120)}</span>`
        :stepper('reps',x.reps||'',1,t(S,'reps'));
      return `<div class="setrow ${mode!=='reps'?'no-weight':''}">
        <span class="setnum">${x.warmup?'W':workNum}</span>
        ${mode==='reps'?stepper('weight',x.weightKg?toDisplay(S,x.weightKg):'',2.5,unitLbl(S)):''}
        ${main}
        <button class="checkbtn ${x.done?'done':''}" data-action="set-done"
          data-item="${ii}" data-set="${si}"
          aria-label="${esc(t(S,'mark_complete'))}">${x.done?'✓':'○'}</button>
        <button class="iconbtn" style="width:36px;height:36px"
          data-action="set-remove" data-item="${ii}" data-set="${si}"
          aria-label="${esc(t(S,'remove_set'))}">−</button>
      </div>
      ${prev?`<div class="prevline">${esc(t(S,'previous'))}:
        ${prev.weightKg?toDisplay(S,prev.weightKg)+' '+unitLbl(S)+' × ':''}${prev.reps||fmtDur(prev.durationSec)}</div>`:''}
      ${x.done&&!x.warmup?`<div class="effortrow"><span class="lbl">${esc(t(S,'effort'))}</span>
        ${['easy','good','hard'].map(v=>`<button class="effortchip ${x.effort===v?'on':''}"
          data-action="set-effort" data-item="${ii}" data-set="${si}"
          data-value="${v}">${esc(t(S,'effort_'+v))}</button>`).join('')}</div>`:''}`;
    }).join('');
    const isBarbell=/barbell/i.test(e.equipmentEn);
    return `<div class="card" style="${item.skipped?'opacity:.55':''}">
      <div class="row">${exThumb(S,e)}
        <div class="grow"><strong>${esc(exName(S,e))}</strong>
          ${item.waitingMachine?`<br><span class="badge-wait">${esc(t(S,'waiting_machine_badge'))}</span>`:''}<br>
          <span class="muted small">${p?esc(setsLbl(p))+(p.restSec?' · '+p.restSec+'s '+esc(t(S,'rest')):'')
            :esc(groupName(S,e.muscleGroup))}</span></div>
        <button class="iconbtn" aria-label="${esc(exName(S,e))}"
          data-action="open-exercise" data-id="${esc(e.id)}" data-from="live"
          data-date="${dateIso}">ⓘ</button></div>
      ${sug?`<div class="suggest"><span class="grow"><strong>${esc(t(S,'smart_suggestion'))}:</strong>
          ${esc(sugText)}</span>
        ${sug.kind==='weight'?`<button class="btn small" data-action="apply-suggestion"
          data-item="${ii}" data-weight="${sug.weightKg}">
          ${esc(t(S,'apply'))} ${toDisplay(S,sug.weightKg)} ${unitLbl(S)}</button>`:''}</div>`:''}
      ${item.skipped?`<p class="muted" style="margin-top:12px">${esc(t(S,'skipped'))}</p>`
        :`<div style="margin-top:14px">${rows}</div>`}
      <div class="row" style="margin-top:10px;flex-wrap:wrap">
        ${item.skipped
          ?`<button class="btn ghost small grow" data-action="item-skip"
              data-item="${ii}">${esc(t(S,'resume_exercise'))}</button>`
          :`<button class="btn ghost small grow" data-action="set-add"
              data-item="${ii}">+ ${esc(t(S,'add_set'))}</button>
            <button class="btn ghost small grow" data-action="rest-open"
              data-sec="${p?p.restSec||S.prefs.restDefaultSec:S.prefs.restDefaultSec}">
              ${esc(t(S,'rest_timer'))}</button>
            <button class="btn ghost small grow" data-action="item-searching"
              data-item="${ii}">${esc(t(S,'searching_btn'))}</button>
            <button class="btn ghost small grow" data-action="item-busy"
              data-item="${ii}">${esc(t(S,'machine_busy_btn'))}</button>
            <button class="btn ghost small grow" data-action="item-skip"
              data-item="${ii}">${esc(t(S,'skip'))}</button>`}
      </div>
      ${!item.skipped?`<div class="row" style="margin-top:8px;flex-wrap:wrap">
        ${mode==='reps'?`<button class="btn ghost small grow" data-action="warmup-open"
          data-item="${ii}">${esc(t(S,'warmup_generator'))}</button>`:''}
        ${isBarbell?`<button class="btn ghost small grow" data-action="plate-open"
          data-item="${ii}">${esc(t(S,'plate_calculator'))}</button>`:''}
        ${e.id==='shadow_boxing'?`<button class="btn ghost small grow"
          data-action="boxing-open" data-date="${dateIso}">
          ${esc(t(S,'open_boxing'))}</button>`:''}
        <button class="btn ghost small grow" data-action="alternatives-open"
          data-item="${ii}">${esc(t(S,'alternatives'))}</button>
      </div>`:''}
    </div>`;
  }).join('');
  return `<div class="view">
    <div class="row" style="margin-bottom:16px">
      <button class="iconbtn flip-rtl" data-action="open-day" data-date="${dateIso}"
        aria-label="${esc(t(S,'back'))}">‹</button>
      <h1 class="grow" style="font-size:22px">${esc(dayTitle(S,pd))}</h1>
      ${statusPill(S,dateIso)}</div>
    ${lastWaiting?`<div class="banner"><span>${esc(t(S,'last_one_reminder'))}
      <strong>${esc(remaining.map(i=>exName(S,exerciseById(S,i.exerciseId))).join('، '))}</strong>
      </span></div>`:''}
    <div class="card" style="text-align:center">
      <span class="statepill ${st}"><span class="pulse"></span>
        ${esc(t(S,'state_'+st))}</span>
      <div class="muted small" style="margin-top:10px">${esc(t(S,'training_time_lbl'))}</div>
      <div class="live-clock" id="live-clock">${fmtDur(times.training)}</div>
      <div class="timegrid">
        <div class="stat"><div class="num" id="t-total">${fmtDur(times.total)}</div>
          <div class="lbl">${esc(t(S,'total_time'))}</div></div>
        <div class="stat"><div class="num" id="t-searching">${fmtDur(times.searching)}</div>
          <div class="lbl">${esc(t(S,'searching_time'))}</div></div>
        <div class="stat"><div class="num" id="t-waiting">${fmtDur(times.waiting)}</div>
          <div class="lbl">${esc(t(S,'waiting_time'))}</div></div>
      </div>
      <div class="progressbar"><div style="width:${pct}%"></div></div>
      <p class="muted small" style="margin:8px 0">${pct}% ${esc(t(S,'completed'))} ·
        ${esc(t(S,'session_saved'))}</p>
      ${st!=='training'?`<button class="btn" data-action="timer-state"
          data-state="training">▶ ${esc(resumeLabel)}</button>`:''}
      <div class="statebtns">
        ${stateBtn('paused',t(S,'pause'))}
        ${stateBtn('searching',t(S,'searching_btn'))}
        ${stateBtn('waiting',t(S,'machine_busy_btn'))}
      </div>
    </div>
    ${!S.readiness[dateIso]&&!ui.readinessSkipped?readinessCard(S,dateIso)
      :S.readiness[dateIso]?readinessCard(S,dateIso,false,ui.adaptedDate===dateIso):''}
    ${items||`<div class="card empty"><p>${esc(t(S,'rest_day_text'))}</p></div>`}
    <div class="card"><label class="field" style="margin:0">
      <span>${esc(t(S,'notes'))}</span>
      <textarea rows="2" data-bind="session-notes"
        placeholder="${esc(t(S,'notes_hint'))}">${esc(s.notes||'')}</textarea></label></div>
    <button class="btn" data-action="finish-open">${esc(t(S,'finish_workout'))}</button>
  </div>`;
}

/* ---------- boxing timer view (digits painted by app.js rAF) ---------- */
export function viewBoxing(S,ui){
  const cfg=S.prefs.boxing;
  const cfgRow=(key,label,val,step,fmt)=>`<div class="settingrow">
    <div class="grow"><strong>${esc(label)}</strong></div>
    <span class="stepper" style="width:170px">
      <button data-action="boxing-cfg" data-key="${key}" data-delta="${-step}"
        aria-label="− ${esc(label)}">−</button>
      <input type="text" readonly value="${esc(fmt(val))}" aria-label="${esc(label)}"
        style="text-align:center;font-weight:750">
      <button data-action="boxing-cfg" data-key="${key}" data-delta="${step}"
        aria-label="+ ${esc(label)}">+</button></span></div>`;
  return `<div class="view">
    ${backHeader(S,t(S,'boxing_timer'),'nav')}
    <div class="card">
      <div class="boxing-stage" id="boxing-stage" data-action="boxing-toggle"
        role="button" tabindex="0" aria-label="${esc(t(S,'tap_pause'))}">
        <div class="boxing-phase" id="boxing-phase">${esc(t(S,'get_ready'))}</div>
        <div class="boxing-digits" id="boxing-digits">${fmtDur(cfg.workSec)}</div>
        <div class="boxing-round" id="boxing-round">
          ${esc(t(S,'round'))} 1 / ${cfg.rounds}</div>
        <div class="reminder" id="boxing-reminder">${esc(t(S,'reminder_guard'))}</div>
        <p class="tiny faint" id="boxing-hint">${esc(t(S,'tap_pause'))}</p>
      </div>
      <div class="row" style="flex-wrap:wrap">
        <button class="btn grow" data-action="boxing-start" id="boxing-start-btn">
          ▶ ${esc(t(S,'start'))}</button>
        <button class="btn ghost grow" data-action="boxing-reset">
          ${esc(t(S,'reset'))}</button>
        <button class="btn ghost grow" data-action="boxing-finish">
          ${esc(t(S,'finish_boxing'))}</button>
      </div>
    </div>
    <div class="card"><h3>${esc(t(S,'boxing_settings'))}</h3>
      ${cfgRow('rounds',t(S,'rounds'),cfg.rounds,1,v=>String(v))}
      ${cfgRow('workSec',t(S,'work_time'),cfg.workSec,30,v=>fmtDur(v))}
      ${cfgRow('restSec',t(S,'rest_time_lbl'),cfg.restSec,15,v=>fmtDur(v))}
      ${cfgRow('prepSec',t(S,'prep_time'),cfg.prepSec,5,v=>fmtDur(v))}
    </div>
  </div>`;
}

/* ---------- charts ---------- */
export function barChart(S,values,labels){
  const max=Math.max(1,...values),W=340,H=140,bw=W/values.length;
  const bars=values.map((v,i)=>{
    const h=Math.max(3,(H-40)*v/max),x=i*bw+bw*.22,y=H-26-h;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw*.56).toFixed(1)}"
      height="${h.toFixed(1)}" rx="5" fill="#2f7bff" opacity="${v?1:.22}"/>
      <text x="${(i*bw+bw/2).toFixed(1)}" y="${H-8}" fill="rgba(244,246,248,.55)"
        font-size="10.5" text-anchor="middle">${esc(labels[i]||'')}</text>
      ${v?`<text x="${(i*bw+bw/2).toFixed(1)}" y="${(y-6).toFixed(1)}"
        fill="#f4f6f8" font-size="11" font-weight="700"
        text-anchor="middle">${v}</text>`:''}`;}).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img"
    aria-label="${esc(t(S,'activity'))}">${bars}</svg>`;
}
export function lineChart(S,points){
  if(points.length<2)return'';
  const W=340,H=140,pL=10,pR=10,pT=16,pB=24;
  const vals=points.map(p=>p.kg),min=Math.min(...vals),max=Math.max(...vals);
  const span=(max-min)||1;
  const X=i=>pL+(W-pL-pR)*i/(points.length-1);
  const Y=v=>pT+(H-pT-pB)*(1-(v-min)/span);
  const path=points.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p.kg).toFixed(1)).join(' ');
  const area=path+` L${X(points.length-1)} ${H-pB} L${X(0)} ${H-pB} Z`;
  const dots=points.map((p,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(p.kg).toFixed(1)}"
    r="3.5" fill="#6ea8ff"><title>${esc(p.date)} · ${p.kg}</title></circle>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img"
      aria-label="${esc(t(S,'strength_chart'))}">
    <path d="${area}" fill="rgba(47,123,255,.13)"/>
    <path d="${path}" fill="none" stroke="#2f7bff" stroke-width="3"
      stroke-linecap="round" stroke-linejoin="round"/>${dots}
    <text x="${pL}" y="${H-6}" fill="rgba(244,246,248,.55)" font-size="10.5">
      ${esc(fmtShort(S,points[0].date))} · ${min}</text>
    <text x="${W-pR}" y="${H-6}" fill="rgba(244,246,248,.55)" font-size="10.5"
      text-anchor="end">${esc(fmtShort(S,points[points.length-1].date))} · ${max}</text>
  </svg>`;
}

/* ---------- progress + history ---------- */
export function viewProgress(S,ui){
  const range=ui.progressRange,st=statsFor(S,range),prs=personalRecords(S);
  const prEx=ui.prExercise&&prs.some(p=>p.exerciseId===ui.prExercise)
    ?ui.prExercise:(prs[0]?.exerciseId||null);
  const hist=prEx?weightHistory(S,prEx):[];
  let bars,labels;
  if(range==='week'){
    const dates=weekDates(0);
    bars=dates.map(d=>{const s=S.sessions[d];
      return s?sessionSetCount(s):0;});
    labels=DAY_SHORT[L(S)];
  }else{
    const n=range==='month'?5:range==='year'?12:8;
    const step=range==='month'?7:range==='year'?30:7;
    bars=Array.from({length:n},(_,i)=>{
      const end=addDays(new Date(),-(n-1-i)*step),start=addDays(end,-(step-1));
      return Object.values(S.sessions)
        .filter(s=>s.date>=isoOf(start)&&s.date<=isoOf(end))
        .reduce((a,s)=>a+sessionSetCount(s),0);});
    labels=bars.map((_,i)=>String(i+1));
  }
  const muscle=Object.entries(st.muscle).sort((a,b)=>b[1]-a[1]);
  const muscleMax=Math.max(1,...muscle.map(([,v])=>v));
  const cmp=sessionComparison(S);
  const segBtn=(v,l)=>`<button class="${range===v?'on':''}"
    aria-pressed="${range===v}" data-action="range" data-value="${v}">${esc(l)}</button>`;
  const delta=(v,unit)=>v===0?esc(t(S,'same_as_last'))
    :(v>0?'+':'')+(Math.round(v*10)/10)+' '+unit;
  const history=Object.values(S.sessions)
    .sort((a,b)=>b.date.localeCompare(a.date));
  const shownHistory=ui.historyShowAll?history:history.slice(0,8);
  return `<div class="view">
    ${header(S,t(S,'progress'),t(S,'progress_sub'))}
    <div class="seg" data-pill="progress"><span class="seg-pill"></span>
      ${segBtn('week',t(S,'week'))}${segBtn('month',t(S,'month'))}
      ${segBtn('year',t(S,'year'))}${segBtn('all',t(S,'all_time'))}</div>
    <div class="card" style="margin-top:14px"><h3>${esc(t(S,'weekly_summary'))}</h3>
      <div class="statgrid">
        <div class="stat"><div class="num">${st.done}</div>
          <div class="lbl">${esc(t(S,'completed'))}</div></div>
        <div class="stat"><div class="num">${esc(fmtDurLong(S,st.duration))}</div>
          <div class="lbl">${esc(t(S,'duration'))}</div></div>
        <div class="stat"><div class="num">${st.sets}</div>
          <div class="lbl">${esc(t(S,'sets_done'))}</div></div>
        <div class="stat"><div class="num">${Math.round(st.volume)}</div>
          <div class="lbl">${esc(t(S,'total_volume'))} (${unitLbl(S)})</div></div>
        <div class="stat"><div class="num">${st.exercises}</div>
          <div class="lbl">${esc(t(S,'exercises_done'))}</div></div>
        <div class="stat"><div class="num" style="font-size:16px;padding-top:5px">
          ${st.mostTrained?esc(groupName(S,st.mostTrained)):'—'}</div>
          <div class="lbl">${esc(t(S,'most_trained'))}</div></div>
      </div>
      ${(st.searching||st.waiting)?`<p class="muted small" style="margin-top:12px">
        ${esc(t(S,'searching_time'))}: ${esc(fmtDurLong(S,st.searching))} ·
        ${esc(t(S,'waiting_time'))}: ${esc(fmtDurLong(S,st.waiting))}</p>`:''}
      <p class="muted small" style="margin-top:8px">${esc(t(S,'motivation_3'))}</p>
    </div>
    <div class="card"><h3>${esc(t(S,'activity'))} · ${esc(t(S,'sets_done'))}</h3>
      ${bars.some(v=>v>0)?barChart(S,bars,labels)
        :`<div class="empty"><p>${esc(t(S,'no_data_yet'))}</p></div>`}</div>
    <div class="card"><h3>${esc(t(S,'muscle_distribution'))}</h3>
      ${muscle.length?muscle.map(([g,v])=>`<div class="musclebar">
          <span>${esc(groupName(S,g))}</span>
          <span class="track"><span class="fill"
            style="display:block;width:${Math.round(100*v/muscleMax)}%"></span></span>
          <span class="val">${v}</span></div>`).join('')
        :`<div class="empty"><p>${esc(t(S,'no_data_yet'))}</p></div>`}</div>
    <div class="card"><h3>${esc(t(S,'session_compare'))}</h3>
      ${cmp&&cmp.previous?`<p class="muted small">${esc(fmtShort(S,cmp.current.date))}
          ${esc(t(S,'vs_last'))} ${esc(fmtShort(S,cmp.previous.date))}</p>
        <dl class="kv">
          <dt>${esc(t(S,'comparison_volume'))}</dt>
          <dd class="tabular">${delta(cmp.delta.volume,unitLbl(S))}</dd>
          <dt>${esc(t(S,'comparison_sets'))}</dt>
          <dd class="tabular">${delta(cmp.delta.sets,'')}</dd>
          <dt>${esc(t(S,'comparison_time'))}</dt>
          <dd class="tabular">${delta(Math.round(cmp.delta.time/60),t(S,'minutes_short'))}</dd>
        </dl>`
        :`<div class="empty"><p>${esc(t(S,'no_compare'))}</p></div>`}</div>
    <div class="card"><h3>${esc(t(S,'strength_per_exercise'))}</h3>
      ${prs.length?`<div class="chiprow" style="margin-bottom:12px">
          ${prs.map(p=>{const e=exerciseById(S,p.exerciseId);
            return e?`<button class="chip ${prEx===p.exerciseId?'on':''}"
              data-action="pr-select" data-id="${esc(p.exerciseId)}">
              ${esc(exName(S,e))}</button>`:'';}).join('')}</div>
        ${hist.length>=2?lineChart(S,hist)
          :`<div class="empty"><p>${esc(t(S,'need_two_sessions'))}</p></div>`}`
        :`<div class="empty"><p>${esc(t(S,'no_records'))}</p></div>`}</div>
    <h2>${esc(t(S,'personal_records'))}</h2>
    ${prs.length?prs.map(p=>{const e=exerciseById(S,p.exerciseId);if(!e)return'';
      return `<button class="exrow" data-action="open-exercise" data-id="${esc(e.id)}"
          data-from="progress">${exThumb(S,e)}
        <span class="grow"><strong>${esc(exName(S,e))}</strong><br>
        <span class="muted small">${esc(fmtShort(S,p.date))}</span></span>
        <strong class="tabular">${toDisplay(S,p.weightKg)} ${unitLbl(S)} × ${p.reps}</strong>
        <span class="chev">›</span></button>`;}).join('')
      :`<div class="card empty"><p>${esc(t(S,'no_records'))}</p></div>`}
    <h2>${esc(t(S,'history'))}</h2>
    ${shownHistory.length?shownHistory.map(s=>{
      const pd=programDay(S,dowMon(parseIso(s.date)));
      return `<button class="exrow" data-action="open-day" data-date="${s.date}">
        <span class="grow"><strong>${esc(pd?dayTitle(S,pd):s.date)}</strong><br>
        <span class="muted small">${esc(fmtShort(S,s.date))} ·
          ${fmtDur(sessionTimes(s).training)} · ${sessionSetCount(s)}
          ${esc(t(S,'sets_done'))} · ${Math.round(sessionVolume(s))} ${unitLbl(S)}</span></span>
        ${statusPill(S,s.date)}<span class="chev">›</span></button>`;}).join('')
      :`<div class="card empty"><p>${esc(t(S,'no_data_yet'))}</p></div>`}
    ${history.length>8&&!ui.historyShowAll
      ?`<button class="btn ghost" data-action="history-all">
          ${esc(t(S,'history_all'))} (${history.length})</button>`:''}
  </div>`;
}

/* ---------- profile / settings ---------- */
function switchRow(S,label,sub,key){
  return `<div class="settingrow"><div class="grow"><strong>${esc(label)}</strong>
    ${sub?`<br><span class="muted small">${esc(sub)}</span>`:''}</div>
    <label class="switch"><input type="checkbox" data-bind="pref-bool"
      data-key="${key}" ${S.prefs[key]?'checked':''}
      aria-label="${esc(label)}"><span class="track"></span></label></div>`;
}
export function viewProfile(S,ui){
  const p=S.prefs;
  const chips=(f,opts)=>`<div class="chiprow">${opts.map(([v,l])=>
    `<button class="chip ${String(p[f])===String(v)?'on':''}"
      aria-pressed="${String(p[f])===String(v)}" data-action="pref-set"
      data-field="${f}" data-value="${v}">${esc(l)}</button>`).join('')}</div>`;
  const perm=(typeof Notification!=='undefined')?Notification.permission:'unsupported';
  const pad2=n=>String(n).padStart(2,'0');
  return `<div class="view">
    ${header(S,t(S,'profile'),t(S,'profile_sub'))}
    <div class="card"><div class="row">
      <div class="avatar" style="width:60px;height:60px;font-size:26px">
        ${(p.name||'').trim()?esc(p.name.trim().charAt(0).toUpperCase()):markSvg(34)}</div>
      <label class="field grow" style="margin:0"><span>${esc(t(S,'your_name'))}</span>
        <input type="text" data-bind="pref-name" value="${esc(p.name)}"
          placeholder="${esc(t(S,'name_placeholder'))}"></label></div></div>
    <div class="card">
      <div class="field"><span>${esc(t(S,'language'))}</span>
        ${chips('language',[['ar','العربية'],['en','English'],['fr','Français']])}</div>
      <div class="field"><span>${esc(t(S,'units'))}</span>
        ${chips('units',[['kg',t(S,'kg')],['lb',t(S,'lb')]])}</div>
      <div class="field"><span>${esc(t(S,'level_lbl'))}</span>
        ${chips('experience',[['beginner',t(S,'beginner')],
          ['intermediate',t(S,'intermediate')],['advanced',t(S,'advanced')]])}</div>
      <div class="field"><span>${esc(t(S,'goal_lbl'))}</span>
        ${chips('goal',[['strength',t(S,'goal_strength')],
          ['muscle',t(S,'goal_muscle')],['boxing',t(S,'goal_boxing')],
          ['general',t(S,'goal_general')]])}</div>
      <div class="field"><span>${esc(t(S,'weekly_goal'))}</span>
        ${chips('weeklyGoal',[[2,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6']])}</div>
      <div class="field" style="margin:0"><span>${esc(t(S,'rest_default'))}</span>
        ${chips('restDefaultSec',[[60,'60s'],[90,'90s'],[120,'120s'],[180,'180s']])}</div>
    </div>
    <div class="card"><h3>${esc(t(S,'preferences'))}</h3>
      ${switchRow(S,t(S,'auto_rest'),'', 'autoRest')}
      ${switchRow(S,t(S,'vibration'),'', 'vibration')}
      ${switchRow(S,t(S,'sound'),'', 'sound')}
      ${switchRow(S,t(S,'haptics'),'', 'haptics')}
      ${switchRow(S,t(S,'entry_animation'),t(S,'entry_animation_sub'),'entryAnimation')}
    </div>
    <div class="card"><h3>${esc(t(S,'notifications'))}</h3>
      ${switchRow(S,t(S,'workout_reminders'),t(S,'reminder_honest'),'notifications')}
      <div class="settingrow"><div class="grow">
        <strong>${esc(t(S,'reminder_time'))}</strong></div>
        <input type="time" style="width:140px" data-bind="reminder-time"
          value="${pad2(p.reminderHour)}:${pad2(p.reminderMinute)}"
          aria-label="${esc(t(S,'reminder_time'))}"></div>
      <div class="field" style="margin-top:12px"><span>${esc(t(S,'reminder_days'))}</span>
        <div class="chiprow">${DAY_SHORT[L(S)].map((d,i)=>
          `<button class="chip ${p.reminderDays.includes(i+1)?'on':''}"
            aria-pressed="${p.reminderDays.includes(i+1)}"
            data-action="reminder-day" data-day="${i+1}">${esc(d)}</button>`).join('')}
        </div></div>
      <p class="muted small">${esc(t(S,'notif_permission'))}:
        ${esc(t(S,'perm_'+perm))}</p>
      ${perm!=='granted'?`<button class="btn ghost" data-action="notif-enable">
        ${esc(t(S,'enable_notifications'))}</button>`:''}
      <button class="btn ghost" style="margin-top:10px" data-action="notif-test">
        ${esc(t(S,'test_notification'))}</button>
      ${ui.installAvailable?`<button class="btn" style="margin-top:10px"
        data-action="install">${esc(t(S,'install_app'))}</button>`:''}
    </div>
    <div class="card"><h3>${esc(t(S,'your_data'))}</h3>
      <p class="muted small">${esc(t(S,'data_local'))}</p>
      <button class="btn ghost" data-action="export">${esc(t(S,'export_data'))}</button>
      <label class="btn ghost" style="margin-top:10px;cursor:pointer">
        ${esc(t(S,'import_data'))}
        <input type="file" accept="application/json,.json"
          data-bind="import-file" hidden></label>
      <button class="btn ghost" style="margin-top:10px" data-action="reset-plan">
        ${esc(t(S,'reset_plan'))}</button>
      <button class="btn danger" style="margin-top:10px" data-action="delete-open">
        ${esc(t(S,'delete_data'))}</button>
    </div>
    <div class="card"><h3>${esc(t(S,'credits'))}</h3>
      <p class="muted small">${esc(t(S,'image_credit'))}</p>
      <p class="muted small">${esc(t(S,'v4_new'))}</p></div>
    <p class="tiny faint" style="text-align:center">NG7 FITNESS ·
      ${esc(t(S,'tagline'))}</p>
  </div>`;
}

/* ---------- sheets ---------- */
export const sheetWrap=inner=>`<div class="sheet-back" data-action="sheet-back">
  <div class="sheet" role="dialog" aria-modal="true">
  <div class="grab"></div>${inner}</div></div>`;
export function busySheetHtml(S,e){
  return sheetWrap(`<h2 style="margin-top:0">${esc(t(S,'busy_sheet_title'))}</h2>
    <p><strong>${esc(exName(S,e))}</strong></p>
    <p class="muted">${esc(t(S,'busy_sheet_text'))}</p>
    <button class="btn" data-action="busy-next">${esc(t(S,'do_next_come_back'))}</button>
    <button class="btn ghost" style="margin-top:10px"
      data-action="alternatives-open">${esc(t(S,'swap_alternative'))}</button>
    <button class="btn ghost" style="margin-top:10px"
      data-action="sheet-close">${esc(t(S,'wait_here'))}</button>`);
}
export function alternativesSheetHtml(S,e,alts){
  return sheetWrap(`<h2 style="margin-top:0">${esc(t(S,'alternatives'))}</h2>
    <p class="muted small">${esc(exName(S,e))} · ${esc(groupName(S,e.muscleGroup))}</p>
    ${alts.length?alts.map(x=>`<button class="exrow" data-action="swap-exercise"
        data-id="${esc(x.id)}">${exThumb(S,x)}
        <span class="grow"><strong>${esc(exName(S,x))}</strong><br>
        <span class="muted small">${esc(field(S,x,'equipment'))}</span></span>
        <span class="chev">›</span></button>`).join('')
      :`<div class="empty"><p>${esc(t(S,'no_alternatives'))}</p></div>`}`);
}
export function warmupSheetHtml(S,e,ramp){
  return sheetWrap(`<h2 style="margin-top:0">${esc(t(S,'warmup_title'))}</h2>
    <p class="muted small">${esc(exName(S,e))} — ${esc(t(S,'warmup_text'))}</p>
    ${ramp.map((x,i)=>`<div class="platerow"><span>${esc(t(S,'warmup_set'))} ${i+1}</span>
      <strong class="tabular">${toDisplay(S,x.weightKg)} ${unitLbl(S)} × ${x.reps}</strong></div>`).join('')}
    <button class="btn" style="margin-top:16px" data-action="warmup-apply">
      ${esc(t(S,'add_warmups'))}</button>`);
}
export function plateResultHtml(S,calc){
  return `<h3>${esc(t(S,'plates_each_side'))}</h3>
    ${calc.perSide.length?calc.perSide.map(x=>`<div class="platerow">
      <span class="tabular">${toDisplay(S,x.plate)} ${unitLbl(S)}</span>
      <strong>× ${x.count}</strong></div>`).join('')
      :`<p class="muted">${esc(t(S,'bar_weight'))}</p>`}
    <p class="muted small" style="margin-top:10px">${esc(t(S,'plate_remainder'))}:
      <strong class="tabular">${toDisplay(S,calc.loadedKg)} ${unitLbl(S)}</strong></p>`;
}
export function plateSheetHtml(S,targetKg,calc){
  return sheetWrap(`<h2 style="margin-top:0">${esc(t(S,'plate_calculator'))}</h2>
    <div class="row" style="align-items:flex-end">
      <label class="field grow"><span>${esc(t(S,'plate_target'))} (${unitLbl(S)})</span>
        <input type="number" id="plate-target" min="0" step="2.5"
          value="${toDisplay(S,targetKg)}"></label>
      <label class="field grow"><span>${esc(t(S,'bar_weight'))} (${unitLbl(S)})</span>
        <input type="number" id="plate-bar" min="0" step="2.5"
          value="${toDisplay(S,20)}"></label></div>
    <div id="plate-result">${plateResultHtml(S,calc)}</div>`);
}
export function pickerSheetHtml(S,mode,listHtml){
  return sheetWrap(`<h2 style="margin-top:0">
      ${esc(t(S,mode==='replace'?'replace_exercise':'add_exercise'))}</h2>
    <label class="field"><input type="search" id="pick-search"
      placeholder="${esc(t(S,'search'))}" aria-label="${esc(t(S,'search'))}"></label>
    <div id="pick-list">${listHtml}</div>`);
}
export function pickerListHtml(S,q){
  q=q.trim().toLowerCase();
  const list=S.exercises.filter(e=>!q||e.nameEn.toLowerCase().includes(q)||
    e.nameAr.includes(q)||(e.nameFr||'').toLowerCase().includes(q));
  return list.length?list.map(e=>`<button class="exrow" data-action="pick"
      data-id="${esc(e.id)}">${exThumb(S,e)}
      <span class="grow"><strong>${esc(exName(S,e))}</strong><br>
      <span class="muted small">${esc(groupName(S,e.muscleGroup))}</span></span>
      <span class="chev">›</span></button>`).join('')
    :`<div class="empty"><p>${esc(t(S,'no_results'))}</p></div>`;
}
export function customSheetHtml(S,e=null){
  const v=(f)=>e?esc(e[f]||''):'';
  return sheetWrap(`<h2 style="margin-top:0">
      ${esc(t(S,e?'edit_exercise':'create_custom'))}</h2>
    <label class="field"><span>${esc(t(S,'exercise_name_en'))}</span>
      <input type="text" id="ce-en" value="${v('nameEn')}"></label>
    <label class="field"><span>${esc(t(S,'exercise_name_ar'))}</span>
      <input type="text" id="ce-ar" value="${v('nameAr')}"></label>
    <label class="field"><span>${esc(t(S,'exercise_name_fr'))}</span>
      <input type="text" id="ce-fr" value="${v('nameFr')}"></label>
    <label class="field"><span>${esc(t(S,'muscle_group'))}</span>
      <select id="ce-group">${GROUPS.map(g=>
        `<option value="${g}" ${e&&e.muscleGroup===g?'selected':''}>
          ${esc(groupName(S,g))}</option>`).join('')}</select></label>
    <label class="field"><span>${esc(t(S,'equipment'))}</span>
      <input type="text" id="ce-equip" value="${v('equipmentEn')}"></label>
    <label class="field"><span>${esc(t(S,'how_to'))}</span>
      <textarea id="ce-how" rows="3">${v('instructionsEn')}</textarea></label>
    <button class="btn" data-action="custom-save">${esc(t(S,'save'))}</button>`);
}
export function confirmSheetHtml(S,title,body,action,danger=true){
  return sheetWrap(`<h2 style="margin-top:0">${esc(title)}</h2>
    <p class="muted">${esc(body)}</p>
    <button class="btn ${danger?'danger':''}" data-action="${action}">
      ${esc(t(S,'confirm'))}</button>
    <button class="btn ghost" style="margin-top:10px" data-action="sheet-close">
      ${esc(t(S,'cancel'))}</button>`);
}
export function restSheetHtml(S,total,left,running){
  const C=2*Math.PI*84;
  return sheetWrap(`<h2 style="text-align:center;margin-top:0">
      ${esc(t(S,'rest_timer'))}</h2>
    <div class="timerwrap">
      <svg width="220" height="220" viewBox="0 0 200 200" aria-hidden="true">
        <circle class="ring track" cx="100" cy="100" r="84" fill="none" stroke-width="12"/>
        <circle id="rest-bar" class="ring bar" cx="100" cy="100" r="84" fill="none"
          stroke-width="12" stroke-dasharray="${C}"
          stroke-dashoffset="${C*(1-(total?left/total:0))}"/></svg>
      <div class="timernum" id="rest-num" aria-live="off">${fmtDur(left)}</div></div>
    <div class="chiprow" style="justify-content:center;margin-bottom:14px">
      ${[60,90,120,180].map(v=>`<button class="chip ${total===v?'on':''}"
        data-action="rest-preset" data-sec="${v}">${v}s</button>`).join('')}
      <button class="chip" data-action="rest-add30">${esc(t(S,'add_30s'))}</button>
    </div>
    <div class="row">
      <input type="number" id="rest-custom" min="5" max="1800" class="grow"
        placeholder="${esc(t(S,'custom_seconds'))}"
        aria-label="${esc(t(S,'custom_seconds'))}">
      <button class="btn ghost small" data-action="rest-custom-set">
        ${esc(t(S,'set'))}</button></div>
    <div class="row" style="margin-top:14px;flex-wrap:wrap">
      <button class="btn grow" id="rest-toggle" data-action="rest-toggle">
        ${running?'❚❚ '+esc(t(S,'pause')):'▶ '+esc(t(S,'resume'))}</button>
      <button class="btn ghost grow" data-action="rest-reset">${esc(t(S,'reset'))}</button>
      <button class="btn ghost grow" data-action="sheet-close">${esc(t(S,'skip'))}</button>
    </div>`);
}
export function completionSheetHtml(S,sess,newPrs,goalHit){
  return sheetWrap(`<div class="celebrate">
    <div class="mark-lg">${markSvg(40)}</div>
    <h2 style="margin-top:0">${esc(t(S,'workout_complete'))}</h2>
    <p class="muted">${esc(t(S,'celebrate_text'))}</p>
    <h3 style="text-align:start">${esc(t(S,'finish_summary'))}</h3>
    ${timeBreakdown(S,sess)}
    <div class="statgrid" style="margin-top:12px">
      <div class="stat"><div class="num">${sessionSetCount(sess)}</div>
        <div class="lbl">${esc(t(S,'sets_done'))}</div></div>
      <div class="stat"><div class="num">${Math.round(sessionVolume(sess))}</div>
        <div class="lbl">${esc(t(S,'total_volume'))} (${unitLbl(S)})</div></div>
    </div>
    ${newPrs.length?`<p style="margin-top:16px" class="muted small">
        ${esc(t(S,'quiet_pr'))}</p><div>${newPrs.map(p=>{
        const e=exerciseById(S,p.exerciseId);
        return `<span class="prchip">${esc(t(S,'pr_chip'))} ·
          ${esc(e?exName(S,e):'')} ${toDisplay(S,p.weightKg)} ${unitLbl(S)}
          × ${p.reps}</span>`;}).join('')}</div>`:''}
    ${goalHit?`<p style="margin-top:14px"><strong>
      ${esc(t(S,'weekly_goal_hit'))}</strong></p>`:''}
    <button class="btn" style="margin-top:18px" data-action="sheet-close">
      ${esc(t(S,'great'))}</button></div>`);
}
export const VIEWS={home:viewHome,workouts:viewWorkouts,day:viewDay,
  exercise:viewExercise,live:viewLive,library:viewLibrary,
  progress:viewProgress,profile:viewProfile,boxing:viewBoxing};
export const NAV_VIEWS=['home','workouts','progress','profile'];
export const navViewFor=view=>({day:'workouts',live:'workouts',
  exercise:'workouts',library:'workouts',boxing:'workouts'})[view]||view;
