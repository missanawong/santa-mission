// Shared pure game rules. This same code is embedded in Code.gs.
const BASIC = BANK.filter(q=>q.type==='basic');
const CHALLENGE = BANK.filter(q=>q.type==='challenge');
const QMAP = Object.fromEntries(BANK.map(q=>[q.id,q]));
const DEFAULT_SETTINGS = {activity:'Christmas-2026',classes:['P4A','P4B','P4C'],challenge:true,leaderboard:true,showRank:true,music:true,animation:true,shuffleQuestions:true,shuffleOptions:true,open:true,paused:false,rankEpoch:1};
function requireRule(ok,msg){if(!ok)throw new Error(msg);}
function newState(challengeAllowed){return {phase:'basic',seq:0,first:{},rescue:{},challenge:{},logs:[],times:{basic:0,rescue:0,challenge:0},challengeAllowed:!!challengeAllowed,challengeAttempted:false,basicDone:false,challengeDone:false,finished:false};}
function missing(s){return BASIC.filter(q=>!s.first[q.id]?.correct&&!s.rescue[q.id]?.correct).map(q=>q.id);}
function countCorrect(o){return Object.values(o).filter(a=>a.correct).length;}
function summarize(s){const first=countCorrect(s.first), challenge=countCorrect(s.challenge), gifts=BASIC.length-missing(s).length;return {first,gifts,challenge,total:first+challenge,accuracy:Object.keys(s.first).length?first/Object.keys(s.first).length:0,firstTime:s.times.basic,correctionTime:s.times.rescue,challengeTime:s.times.challenge,totalTime:s.times.basic+s.times.rescue+s.times.challenge,firstComplete:Object.keys(s.first).length===BASIC.length,basicDone:s.basicDone,challengeAttempted:s.challengeAttempted,challengeDone:s.challengeDone,finished:s.finished,phase:s.phase};}
function applyEvent(s,e){requireRule(!s.finished,'Session finished');requireRule(Number.isInteger(e.seq)&&e.seq===s.seq+1,'Event sequence mismatch');
 if(e.kind==='answer'){
  const q=QMAP[e.qid]; const p=s.phase; requireRule(q&&e.phase===p&&['basic','rescue','challenge'].includes(p),'Wrong question phase');
  requireRule(q.options.includes(e.selected),'Invalid answer'); requireRule(Number.isInteger(e.ms)&&e.ms>=0&&e.ms<=86400000,'Invalid response time');
  requireRule(p==='basic'?q.type==='basic'&&!s.first[q.id]:p==='challenge'?q.type==='challenge'&&!s.challenge[q.id]:q.type==='basic'&&missing(s).includes(q.id),'Question already completed or not available');
  const attempt=s.logs.filter(l=>l.qid===q.id).length+1;const log={seq:e.seq,qid:q.id,phase:p,selected:e.selected,correct:e.selected===q.answer,ms:e.ms,attempt};
  s.logs.push(log);s.times[p]+=e.ms; s[p==='basic'?'first':p][q.id]=log;
  if(p==='basic'&&Object.keys(s.first).length===BASIC.length){s.phase=missing(s).length?'rescue':'reward';s.basicDone=!missing(s).length;}
  if(p==='rescue'&&!missing(s).length){s.phase='reward';s.basicDone=true;}
  if(p==='challenge'&&Object.keys(s.challenge).length===CHALLENGE.length){s.challengeDone=true;s.phase='end';}
 } else if(e.kind==='openReward'){requireRule(s.phase==='reward','Reward unavailable');s.phase='offer';}
 else if(e.kind==='accept'){requireRule(s.phase==='offer'&&s.challengeAllowed,'Challenge unavailable');s.challengeAttempted=true;s.phase='challenge';}
 else if(e.kind==='finish'){requireRule(s.phase==='offer'||s.phase==='end','Mission incomplete');s.phase='result';s.finished=true;}
 else throw new Error('Unknown event');s.seq=e.seq;return s;
}
function shuffle(a,on=true){a=[...a];if(on)for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function rankRows(rows,kind){const score=r=>kind==='basic'?r.first:kind==='challenge'?r.challenge:r.total;const time=r=>kind==='basic'?r.firstTime:kind==='challenge'?r.challengeTime:r.firstTime+r.challengeTime;const eligible=r=>kind==='basic'?r.basicDone:kind==='challenge'?r.challengeDone:r.finished;const sort=(a,b)=>score(b)-score(a)||time(a)-time(b)||String(a.start).localeCompare(String(b.start))||a.id.localeCompare(b.id);const best=new Map();rows.filter(eligible).sort(sort).forEach(r=>{if(!best.has(r.studentId))best.set(r.studentId,r);});return [...best.values()].map((r,i)=>({rank:i+1,alias:r.alias,className:r.className,score:score(r),ms:time(r)}));}
