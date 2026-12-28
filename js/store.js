/* NG7 FITNESS rebuild — state, seed, migration, sanitize, backup.
   Same localStorage key as v10 (ng7fitness_v1): migration is in-place.
   programVersion 3 -> 4 (once, v17): program replaced with the expanded
   v17 program, seed exercise content refreshed, new exercises added.
   History sessions, PRs (derived from sessions), settings, profile,
   language, favorites and custom exercises are preserved. Later user
   edits persist (gate). Corrupted/partial/wrong-type storage is
   sanitized or seeded — never crashes, never wipes valid history. */
import{PROGRAM_DAYS,PROGRAM_EXERCISES,EXERCISES,GROUPS}from'./data.js';
import{clamp,num,clampWeight,clampReps,clampDuration,clampSets,
  TIMER_STATES,emptyBuckets}from'./domain.js';

export const LS_KEY='ng7fitness_v1';
export const PROGRAM_VERSION=4;
const clone=v=>JSON.parse(JSON.stringify(v));
const str=(v,fb='')=>typeof v==='string'?v:fb;

export function detectLang(navLang=''){
  const l=String(navLang||(typeof navigator!=='undefined'?navigator.language:'')||'en').toLowerCase();
  return l.startsWith('fr')?'fr':l.startsWith('ar')?'ar':'en';
}
export function defaultPrefs(navLang){
  return{onboarded:false,name:'',language:detectLang(navLang),units:'kg',
    experience:'beginner',goal:'strength',notifications:false,
    reminderHour:17,reminderMinute:30,reminderDays:[1,2,4,5,6],
    restDefaultSec:90,vibration:true,sound:true,haptics:true,weeklyGoal:5,
    autoRest:true,entryAnimation:true,nameMigrationV15:true,boxing:{rounds:3,workSec:120,restSec:60,prepSec:10}};
}
export function seedState(navLang){
  return{version:3,programVersion:PROGRAM_VERSION,prefs:defaultPrefs(navLang),
    exercises:clone(EXERCISES),programDays:clone(PROGRAM_DAYS),
    programExercises:clone(PROGRAM_EXERCISES),sessions:{},
    readiness:{},activeRest:null,boxingTimer:null};
}

const EX_TEXT_FIELDS=['nameEn','nameAr','nameFr','musclesEn','musclesAr','musclesFr',
  'equipmentEn','equipmentAr','equipmentFr','instructionsEn','instructionsAr',
  'instructionsFr','mistakesEn','mistakesAr','mistakesFr','safetyEn','safetyAr',
  'safetyFr','startEn','startAr','startFr','endEn','endAr','endFr',
  'breathingEn','breathingAr','breathingFr','beginnerEn','beginnerAr','beginnerFr'];
const MODES=['reps','duration','rounds','side'];

function sanitizePrefs(raw,navLang){
  const p=Object.assign(defaultPrefs(navLang),
    raw&&typeof raw==='object'?raw:{});
  if(!['en','ar','fr'].includes(p.language))p.language=detectLang(navLang);
  if(!['kg','lb'].includes(p.units))p.units='kg';
  if(!['beginner','intermediate','advanced'].includes(p.experience))p.experience='beginner';
  if(!['strength','muscle','boxing','general'].includes(p.goal))p.goal='strength';
  p.name=str(p.name).slice(0,80).trim();p.onboarded=!!p.onboarded;
  /* v15: no baked-in personal name. Older builds suggested one in the
     name fields; clear that exact stored value once, whatever its
     provenance, then remember the migration so a name typed later —
     any name — is kept. */
  if(!(raw&&raw.nameMigrationV15===true)){
    if(/^(nabil|نبيل)$/i.test(p.name))p.name='';
    p.nameMigrationV15=true;
  }
  p.weeklyGoal=clamp(Math.round(num(p.weeklyGoal,5))||5,1,7);
  p.restDefaultSec=clamp(Math.round(num(p.restDefaultSec,90))||90,5,1800);
  p.reminderHour=clamp(Math.round(num(p.reminderHour,17)),0,23);
  p.reminderMinute=clamp(Math.round(num(p.reminderMinute,30)),0,59);
  p.reminderDays=Array.isArray(p.reminderDays)
    ?[...new Set(p.reminderDays.map(Number).filter(d=>d>=1&&d<=7))].sort()
    :[1,2,4,5,6];
  ['notifications','vibration','sound','haptics','autoRest','entryAnimation']
    .forEach(k=>p[k]=p[k]===undefined?defaultPrefs(navLang)[k]:!!p[k]);
  const b=(p.boxing&&typeof p.boxing==='object')?p.boxing:{};
  p.boxing={rounds:clamp(Math.round(num(b.rounds,3))||3,1,30),
    workSec:clamp(Math.round(num(b.workSec,120))||120,10,3600),
    restSec:clamp(Math.round(num(b.restSec,60)),0,3600),
    prepSec:clamp(Math.round(num(b.prepSec,10)),0,600)};
  return p;
}

function sanitizeExercises(raw,refreshSeed){
  const seedById=Object.fromEntries(EXERCISES.map(e=>[e.id,e]));
  const list=(Array.isArray(raw)?raw:[])
    .filter(e=>e&&typeof e==='object'&&typeof e.id==='string'&&e.id)
    .map(e=>{
      const base=seedById[e.id];
      const out=Object.assign({},e);
      EX_TEXT_FIELDS.forEach(f=>{
        if(refreshSeed&&base&&base[f]&&!out.isCustom)out[f]=base[f];
        else if(typeof out[f]!=='string')
          out[f]=(base&&base[f])||out.nameEn||out.nameAr||'';});
      if(refreshSeed&&base&&!out.isCustom){
        out.muscleGroup=base.muscleGroup;out.mode=base.mode;
        out.alternatives=clone(base.alternatives||[]);out.restSec=base.restSec;}
      if(!GROUPS.includes(out.muscleGroup))
        out.muscleGroup=(base&&base.muscleGroup)||'Custom';
      if(!MODES.includes(out.mode))out.mode=(base&&base.mode)||'reps';
      out.isCustom=!!out.isCustom;out.favorite=!!out.favorite;
      out.isTendon=!!out.isTendon;
      out.alternatives=Array.isArray(out.alternatives)
        ?out.alternatives.filter(x=>typeof x==='string'):[];
      out.restSec=clamp(Math.round(num(out.restSec,60)),0,1800);
      return out;});
  /* dedupe by id, first wins */
  const seen=new Set(),dedup=list.filter(e=>!seen.has(e.id)&&seen.add(e.id));
  if(refreshSeed||!dedup.length){
    EXERCISES.forEach(e=>{if(!seen.has(e.id))dedup.push(clone(e));});
  }
  return dedup;
}

function sanitizeProgramDays(raw){
  const list=Array.isArray(raw)?raw:[];
  return PROGRAM_DAYS.map(sd=>{
    const d=list.find(x=>x&&typeof x==='object'&&x.dayOfWeek===sd.dayOfWeek);
    if(!d)return clone(sd);
    const out=Object.assign(clone(sd),d,{dayOfWeek:sd.dayOfWeek});
    if(!['WORKOUT','RECOVERY','OPTIONAL','REST'].includes(out.type))out.type=sd.type;
    ['targetMin','targetMax'].forEach(f=>{if(sd[f]!==undefined&&!(Number(out[f])>0))out[f]=sd[f];});
    ['titleEn','titleAr','titleFr','goalEn','goalAr','goalFr']
      .forEach(f=>{if(typeof out[f]!=='string'||!out[f])out[f]=sd[f]||'';});
    return out;});
}
function sanitizeProgramExercises(raw,exIds){
  if(!Array.isArray(raw))return clone(PROGRAM_EXERCISES);
  return raw.filter(x=>x&&typeof x==='object'&&exIds.has(x.exerciseId)
      &&x.dayOfWeek>=1&&x.dayOfWeek<=7)
    .map((x,i)=>({id:str(x.id,'pe'+i)||'pe'+i,
      dayOfWeek:Math.round(num(x.dayOfWeek,1)),
      exerciseId:x.exerciseId,sets:clampSets(x.sets),
      repsText:str(x.repsText,'10').slice(0,24)||'10',
      restSec:clamp(Math.round(num(x.restSec)),0,1800),
      mode:MODES.includes(x.mode)?x.mode:'reps',
      durationSec:clampDuration(x.durationSec),
      sortOrder:Number.isFinite(Number(x.sortOrder))?Number(x.sortOrder):i}));
}

function sanitizeReadiness(r){
  if(!r||typeof r!=='object')return null;
  /* v10 shape {sleep,soreness,energy} (soreness 3=sore) -> rebuild shape
     {sleep,fatigue,soreness} (3=best). Detect by presence of energy. */
  const v=(x,fb=2)=>clamp(Math.round(num(x,fb))||fb,1,3);
  if(r.energy!==undefined&&r.fatigue===undefined)
    return{sleep:v(r.sleep),fatigue:v(r.energy),soreness:4-v(r.soreness)};
  if(r.sleep===undefined&&r.fatigue===undefined&&r.soreness===undefined)return null;
  return{sleep:v(r.sleep),fatigue:v(r.fatigue),soreness:v(r.soreness)};
}

function sanitizeSessions(raw){
  const out={};
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;
  Object.keys(raw).forEach(key=>{
    const sess=raw[key];
    if(!sess||typeof sess!=='object'||!/^\d{4}-\d{2}-\d{2}$/.test(key))return;
    const s=Object.assign({},sess);
    s.date=key;
    if(!['IN_PROGRESS','COMPLETED'].includes(s.status))s.status='IN_PROGRESS';
    s.notes=str(s.notes).slice(0,2000);
    s.durationSec=clampDuration(s.durationSec);
    s.startedAt=num(s.startedAt)||null;s.finishedAt=num(s.finishedAt)||null;
    s.items=(Array.isArray(s.items)?s.items:[])
      .filter(it=>it&&typeof it==='object'&&typeof it.exerciseId==='string')
      .map(it=>({exerciseId:it.exerciseId,skipped:!!it.skipped,
        waitingMachine:!!it.waitingMachine,
        mode:MODES.includes(it.mode)?it.mode:null,
        repsText:str(it.repsText).slice(0,24),
        restSec:clamp(Math.round(num(it.restSec)),0,1800),
        sets:(Array.isArray(it.sets)?it.sets:[])
          .filter(x=>x&&typeof x==='object')
          .map(x=>({weightKg:clampWeight(x.weightKg),reps:clampReps(x.reps),
            durationSec:clampDuration(x.durationSec),done:!!x.done,
            warmup:!!x.warmup,
            effort:['easy','good','hard'].includes(x.effort)?x.effort:null}))}));
    if(!s.timeBuckets||typeof s.timeBuckets!=='object'){
      s.timeBuckets=emptyBuckets();
      s.timeBuckets.training=s.durationSec||0;
      s.timerState=s.status==='COMPLETED'?'done':(s.runningSince?'training':'paused');
      s.timerSince=s.runningSince||null;
    }else{
      const b=emptyBuckets();
      TIMER_STATES.forEach(k=>b[k]=clampDuration(s.timeBuckets[k]));
      s.timeBuckets=b;
      if(s.status==='COMPLETED'){s.timerState='done';s.timerSince=null;}
      else if(!TIMER_STATES.includes(s.timerState)){
        s.timerState='paused';s.timerSince=Date.now();}
      else s.timerSince=num(s.timerSince)||Date.now();
    }
    s.runningSince=s.timerState==='training'?(num(s.runningSince)||s.timerSince):null;
    s.readiness=sanitizeReadiness(s.readiness);
    out[key]=s;});
  return out;
}

function sanitizeTimer(t,kind){
  if(!t||typeof t!=='object')return null;
  if(kind==='rest'){
    const endsAt=num(t.endsAt),pausedLeft=t.pausedLeft==null?null:num(t.pausedLeft);
    if(!endsAt&&pausedLeft==null)return null;
    return{total:clamp(Math.round(num(t.total,90))||90,5,1800),endsAt,
      pausedLeft:pausedLeft==null?null:clamp(pausedLeft,0,1800),
      date:str(t.date),prevState:TIMER_STATES.includes(t.prevState)?t.prevState:null};}
  const startedAt=num(t.startedAt);
  if(!startedAt&&!num(t.accumulatedSec))return null;
  return{startedAt:startedAt||null,
    accumulatedSec:clamp(num(t.accumulatedSec),0,86400),
    paused:!!t.paused,date:str(t.date),
    cfg:(t.cfg&&typeof t.cfg==='object')?t.cfg:null,
    warnedPhase:num(t.warnedPhase,-1)};
}

/* Migrate/sanitize any stored or imported state. `now` injectable. */
export function migrateState(raw,navLang){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return seedState(navLang);
  /* A state with no usable prefs AND no exercises AND no sessions is
     treated as corrupt -> seed. Valid history alone is never wiped:
     sessions survive even if prefs/exercises are broken. */
  const hasSessions=raw.sessions&&typeof raw.sessions==='object'
    &&!Array.isArray(raw.sessions)&&Object.keys(raw.sessions).length>0;
  const hasPrefs=raw.prefs&&typeof raw.prefs==='object';
  const hasExercises=Array.isArray(raw.exercises)&&raw.exercises.length>0;
  if(!hasPrefs&&!hasExercises&&!hasSessions)return seedState(navLang);

  const rebuildProgram=raw.programVersion!==PROGRAM_VERSION;
  const st={version:3,programVersion:PROGRAM_VERSION};
  st.prefs=sanitizePrefs(raw.prefs,navLang);
  st.exercises=sanitizeExercises(raw.exercises,rebuildProgram);
  const exIds=new Set(st.exercises.map(e=>e.id));
  if(rebuildProgram){
    st.programDays=clone(PROGRAM_DAYS);
    st.programExercises=clone(PROGRAM_EXERCISES);
    if(st.prefs.weeklyGoal===undefined)st.prefs.weeklyGoal=5;
  }else{
    st.programDays=sanitizeProgramDays(raw.programDays);
    st.programExercises=sanitizeProgramExercises(raw.programExercises,exIds);
  }
  st.sessions=sanitizeSessions(raw.sessions);
  st.readiness={};
  if(raw.readiness&&typeof raw.readiness==='object'&&!Array.isArray(raw.readiness))
    Object.keys(raw.readiness).forEach(k=>{
      if(/^\d{4}-\d{2}-\d{2}$/.test(k)){
        const r=sanitizeReadiness(raw.readiness[k]);
        if(r)st.readiness[k]=r;}});
  /* lift session readiness into the per-date map (home prompt) */
  Object.values(st.sessions).forEach(s=>{
    if(s.readiness&&!st.readiness[s.date])st.readiness[s.date]=s.readiness;});
  st.activeRest=sanitizeTimer(raw.activeRest,'rest');
  st.boxingTimer=sanitizeTimer(raw.boxingTimer,'boxing');
  return st;
}

/* Import validation: v10 export and rebuild export both accepted.
   Returns migrated state or null when the file is not a backup. */
export function importState(parsed,navLang){
  if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))return null;
  const okPrefs=parsed.prefs&&typeof parsed.prefs==='object';
  const okEx=Array.isArray(parsed.exercises)&&parsed.exercises.length>0;
  const okSess=parsed.sessions&&typeof parsed.sessions==='object'
    &&!Array.isArray(parsed.sessions);
  if(!okPrefs||!okEx||!okSess)return null;
  return migrateState(parsed,navLang);
}
export const exportState=state=>JSON.stringify(state,null,2);

/* ---------- browser persistence (guarded for Node) ---------- */
export function loadState(storage){
  try{
    const raw=storage?storage.getItem(LS_KEY)
      :(typeof localStorage!=='undefined'?localStorage.getItem(LS_KEY):null);
    if(!raw)return seedState();
    const migrated=migrateState(JSON.parse(raw));
    saveState(migrated,storage); /* persist migration/sanitization now (B7) */
    return migrated;
  }catch(e){return seedState();}
}
let saveWarned=false;
export function saveState(state,storage,onError){
  const write=()=>{
    try{
      if(storage)storage.setItem(LS_KEY,JSON.stringify(state));
      else if(typeof localStorage!=='undefined')
        localStorage.setItem(LS_KEY,JSON.stringify(state));
      return true;
    }catch(e){
      if(!saveWarned){saveWarned=true;if(onError)onError(e);}
      return false;}};
  /* immediate write: a refresh mid-workout must never lose a set.
     (State is small; debouncing would risk the interrupted-session
     guarantee for no measurable gain.) */
  return write();
}
