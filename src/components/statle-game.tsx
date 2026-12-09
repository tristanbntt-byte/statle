"use client";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode, type CSSProperties } from "react";
import { ArrowRight, BarChart3, CircleHelp, Crown, Flag, Flame, Home, Share2, Sparkles, Volume2, VolumeX, Timer, Star } from "lucide-react";
import { dailyQuestions } from "@/data/daily-questions";
import { formatAnswer, scoreGuess } from "@/lib/scoring";
type Attempt = { guess:number; score:number; timedOut?:boolean };
type Phase = "home" | "question" | "climbing" | "results";
type GameMode = {name:string;tag:string;description:string;access:"FREE"|"PRO";format:string};
const gameModes:GameMode[]=[{name:"Daily Statle",tag:"THE DAILY CHALLENGE",description:"Seven fresh stats, one shared daily climb. Compare your score with everyone.",access:"FREE",format:"7 QUESTIONS · 20 SEC EACH"},{name:"Endless Practice",tag:"NO CLOCK, NO PRESSURE",description:"Train your estimation instinct with an endless stream of surprising numbers.",access:"PRO",format:"UNLIMITED QUESTIONS"},{name:"Category Expeditions",tag:"PICK YOUR TERRITORY",description:"Go deep on science, sport, geography, nature, culture, food, tech and more.",access:"PRO",format:"CHOOSE A SUBJECT"},{name:"Higher or Lower",tag:"THE NUMBER LADDER",description:"Will the next stat be bigger or smaller? Build a streak before one wrong call ends it.",access:"PRO",format:"STREAK MODE"},{name:"Bullseye",tag:"PRECISION RUN",description:"Every guess is a shot at the target. Stack close estimates for a perfect run.",access:"PRO",format:"10 PRECISION SHOTS"},{name:"Stat Survival",tag:"ONE LIFE LEFT",description:"Beat the accuracy threshold each round. The stats get stranger as you climb.",access:"PRO",format:"ELIMINATION MODE"},{name:"Daily Duel",tag:"CHALLENGE A FRIEND",description:"Take the same stat set and see who can estimate closest. Async challenges planned.",access:"PRO",format:"FRIEND CHALLENGE"}];
const SECONDS = 20;
function sound(kind:"climb"|"win"|"timeout"|"click"="click") {
  try {
    const c = new window.AudioContext();
    const notes = kind==="climb" ? [440,554,659,880] : kind==="win" ? [523,659,784,1047] : kind==="timeout" ? [330,260] : [660,880];
    notes.forEach((n,i)=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.12;o.type="square";o.frequency.value=n;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.035,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.13);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.14);});
    window.setTimeout(()=>void c.close(),1000);
  } catch {}
}
function MountainWorld({score,animated,children}:{score:number;animated:boolean;children?:ReactNode}) {
 const p=Math.min(1,score/7000);
 return <div className={"mountain-world "+(animated?"is-climbing":"")}>
  <div className="world-sun"/><div className="world-cloud cloud-one"/><div className="world-cloud cloud-two"/><div className="world-stars">✦　✧　✦</div>
  <svg className="world-mountain" viewBox="0 0 760 340" preserveAspectRatio="xMidYMax meet" aria-label="Colourful pixel-art mountain">
   <defs><pattern id="pixelGrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#f8ffe5" strokeOpacity=".13"/></pattern><clipPath id="mountClip"><path d="M0 335L90 292L154 300L238 224L302 239L382 164L442 181L540 82L602 112L686 12L760 335Z"/></clipPath></defs>
   <path d="M0 335L90 292L154 300L238 224L302 239L382 164L442 181L540 82L602 112L686 12L760 335Z" fill="#6d9d4c" stroke="#274c36" strokeWidth="7"/>
   <g clipPath="url(#mountClip)"><rect width="760" height="340" fill="url(#pixelGrid)"/><path d="M0 335L90 292L154 300L238 224L302 239L382 164L442 181L540 82L602 112L686 12L760 335" fill="none" stroke="#c7ed75" strokeWidth="7" strokeDasharray="12 9"/></g>
   <path d="M651 35V-7" stroke="#fff2c4" strokeWidth="5"/><path d="M651 -7L700 7L651 22Z" fill="#ff875c" stroke="#284b34" strokeWidth="3"/>
   <g fill="#eaf7c0" fontFamily="monospace" fontSize="12"><text x="20" y="318">BASE CAMP</text><text x="663" y="49">SUMMIT!</text></g>
   <g fill="#e4f3b1"><rect x="125" y="275" width="18" height="12"/><rect x="272" y="209" width="15" height="11"/><rect x="411" y="145" width="17" height="11"/><rect x="563" y="63" width="16" height="11"/></g>
  </svg>
  <div className={"pixel-hiker "+(animated?"hiker-jump":"")} style={{left:(8+p*78)+"%",bottom:(8+p*63)+"%"}}><span className="hiker-backpack"/><span className="hiker-head"/><span className="hiker-body"/><span className="hiker-legs"/></div>
  <div className="world-altitude"><span>▲ ALTITUDE</span><strong>{score.toLocaleString("en-US")} <small>PTS</small></strong></div><div className="world-progress"><span style={{width:(p*100)+"%"}}/></div>{children}
 </div>;
}
export default function StatleGame() {
 const [phase,setPhase]=useState<Phase>("home");
 const [index,setIndex]=useState(0);
 const [value,setValue]=useState("");
 const [attempts,setAttempts]=useState<Record<number,Attempt>>({});
 const [last,setLast]=useState<Attempt|null>(null);
 const [soundOn,setSoundOn]=useState(true);
 const [showHow,setShowHow]=useState(false);
 const [timeLeft,setTimeLeft]=useState(SECONDS);
 const [copied,setCopied]=useState(false);
 const question=dailyQuestions[index];
 const total=useMemo(()=>Object.values(attempts).reduce((s,a)=>s+a.score,0),[attempts]);
 const completed=Object.keys(attempts).length;
 const summit=total>=6500;
 useEffect(()=>{
  if(phase!=="question") return;
  setTimeLeft(SECONDS);
  const timer=window.setInterval(()=>{
   setTimeLeft(t=>{
    if(t<=1){window.clearInterval(timer);const miss={guess:0,score:0,timedOut:true} as Attempt;setAttempts(a=>({...a,[question.id]:miss}));setLast(miss);setPhase("climbing");if(soundOn)sound("timeout");return 0;}
    return t-1;
   });
  },1000);
  return ()=>window.clearInterval(timer);
 },[phase,index,question.id,soundOn]);
 useEffect(()=>{
  if(phase!=="climbing")return;
  const timer=window.setTimeout(()=>{if(index===dailyQuestions.length-1)setPhase("results");else{setIndex(i=>i+1);setValue("");setPhase("question");}},2600);
  return ()=>window.clearTimeout(timer);
 },[phase,index]);
 function begin(){setIndex(0);setValue("");setAttempts({});setLast(null);setPhase("question");if(soundOn)sound("click");}
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const guess=Number(value.replace(",","."));if(!value.trim()||!Number.isFinite(guess)||guess<0||phase!=="question"||timeLeft<=0)return;const result={guess,score:scoreGuess(guess,question.answer)};setAttempts(a=>({...a,[question.id]:result}));setLast(result);setPhase("climbing");if(soundOn)sound(result.score>=800?"win":"climb");}
 async function share(){const rows=dailyQuestions.map((q,i)=>attempts[q.id]?(i+1)+". "+attempts[q.id].score+"/1000":"⬜");const txt=["STATLE • "+total.toLocaleString("en-US")+" / 7,000",...rows,"Play: "+window.location.origin].join("\n");try{if(navigator.share)await navigator.share({title:"My STATLE score",text:txt});else{await navigator.clipboard.writeText(txt);setCopied(true);window.setTimeout(()=>setCopied(false),2200);}}catch{}}
 return <main className="site-shell">
  <header className="topbar"><a className="brand" href="#" onClick={e=>{e.preventDefault();setPhase("home");}}><span className="brand-mark">S<span>.</span></span><span className="brand-name">STATLE</span></a><div className="top-actions"><button className="icon-button" onClick={()=>setShowHow(v=>!v)} aria-label="How to play"><CircleHelp size={18}/></button><button className="icon-button" onClick={()=>setSoundOn(v=>!v)} aria-label="Toggle sound">{soundOn?<Volume2 size={18}/>:<VolumeX size={18}/>}</button><a className="pro-link" href="#pro"><Crown size={14}/> GO PRO</a></div></header>
  {showHow&&<section className="how-panel"><button className="close-how" onClick={()=>setShowHow(false)}>×</button><strong>HOW TO PLAY</strong><p>Seven surprising stats from all kinds of subjects. Estimate each answer in 20 seconds.</p><p>Every point sends your hiker higher. Reach 6,500 points to claim the summit. A perfect run is 7,000.</p></section>}
  {phase==="home"?<section className="home-hero">
   <div className="eyebrow"><span className="live-dot"/> THE DAILY NUMBER ADVENTURE</div><h1>CHOOSE YOUR<br/><span>EXPEDITION.</span></h1><p className="hero-copy">Every game is a new way to think in numbers.<br/>Pick a challenge and start climbing.</p>
   <div className="mode-grid">{gameModes.map(mode=><button key={mode.name} className={"mode-card "+(mode.name==="Daily Statle"?"featured-mode":"")+(mode.access==="PRO"?" pro-mode":"")} onClick={()=>{if(mode.name==="Daily Statle")begin();else {if(soundOn)sound("click");window.alert(mode.name+" is part of STATLE PRO and is coming soon. Daily Statle is free to play.");}}}>
    <div className="mode-card-top"><span className="mode-tag">{mode.tag}</span><span className={"access-tag "+(mode.access==="PRO"?"paid-tag":"free-tag")}>{mode.access==="PRO"?<><Crown size={11}/> PRO</>:"FREE"}</span></div>
    <h2>{mode.name}</h2><p>{mode.description}</p><div className="mode-card-bottom"><span>{mode.format}</span><ArrowRight size={16}/></div>
   </button>)}</div>
   <div className="home-mountain"><MountainWorld score={0} animated={false}/><div className="home-hiker-caption">YOUR NEXT GREAT GUESS STARTS HERE!</div></div>
   <div className="home-meta"><span><Timer size={13}/> DAILY CHALLENGE FREE FOREVER</span><span><Star size={13}/> PRO FROM €2.99 / MONTH</span></div>
  </section>:<>
   <section className="play-heading"><div className="eyebrow"><span className="live-dot"/> DAILY NUMBER ADVENTURE</div><h1>THE <span>CLIMB.</span></h1><div className="play-meta"><span>CHECKPOINT {String(Math.min(index+1,7)).padStart(2,"0")} / 07</span><strong>{total.toLocaleString("en-US")} <small>/ 7,000 PTS</small></strong></div></section>
   <section className="game-wrap"><MountainWorld score={total} animated={phase==="climbing"}><div className="climb-overlay" style={{"--climb-progress":Math.min(1,total/7000),"--player-side":total/7000>.52?1:0} as CSSProperties & {"--climb-progress":number;"--player-side":number}}><div className="expedition-progress">{dailyQuestions.map((q,i)=><span key={q.id} className={i<completed?"cleared":i===index?"current":""}/>)}</div>
    {phase==="question"&&<section className="question-card overlay-question" key={question.id} style={{left:(total/7000>.52?36:2)+"%",top:Math.max(12,68-Math.min(1,total/7000)*48)+"%"}}>
     <div className="question-topline"><span>CHECKPOINT {String(index+1).padStart(2,"0")} <b>/ 07</b></span><span className={"difficulty "+question.difficulty.toLowerCase()}>{question.difficulty}</span></div>
     <div className="category-row"><span className="category-icon"><BarChart3 size={15}/></span><span>{question.category}</span><span className="niche-tag">NICHE DATA</span></div>
     <h2>{question.prompt}</h2>
     <div className={"timer-row "+(timeLeft<=5?"urgent":"")}><div className="timer-label"><Timer size={15}/> TIME TO ESTIMATE</div><strong>{String(timeLeft).padStart(2,"0")}<small> SEC</small></strong><div className="timer-track"><div style={{width:(timeLeft/SECONDS*100)+"%"}}/></div></div>
     <form className="guess-form" onSubmit={submit}><label htmlFor="guess">YOUR ESTIMATE</label><div className="input-row"><input id="guess" type="number" inputMode="decimal" min="0" step="any" placeholder="Enter your guess…" value={value} onChange={e=>setValue(e.target.value)} autoComplete="off"/><span className="unit-label">{question.unit}</span></div><button className="primary-button submit-button" type="submit" disabled={!value.trim()||!Number.isFinite(Number(value.replace(",",".")))}><span>LOCK IN GUESS</span><ArrowRight size={17}/></button></form>
     <div className="card-footer"><span><Flame size={14}/> TRUST YOUR INSTINCT.</span><span>MAX 1,000 PTS</span></div>
    </section>}
    {phase==="climbing"&&last&&<section className="climb-celebration" key={index} style={{left:(total/7000>.52?36:2)+"%",top:Math.max(16,65-Math.min(1,total/7000)*44)+"%"}}><div className="celebration-spark">✦ ✧ ✦</div><div className="eyebrow">{last.timedOut?"THE CLOCK GOT YOU!":"NICE GUESS, CLIMBER!"}</div><h2>{last.score>=800?"BIG LEAP!":last.score>=400?"UP YOU GO!":"KEEP CLIMBING!"}</h2><div className="climb-points">{last.score>=800?"★ ":"＋"}{last.score.toLocaleString("en-US")} <small>POINTS</small></div><div className="climb-answer">THE ANSWER:<strong>{formatAnswer(question.answer,question.decimals??0)} {question.unit}</strong></div><div className="climb-motion-label"><span className="motion-dot"/> YOUR HIKER IS MAKING THE CLIMB...</div><div className="climb-bounce-stars">✧　✦　✧</div></section>}
    {phase==="results"&&<section className="finish-card overlay-question"><div className="finish-icon"><Sparkles size={28}/></div><div className="eyebrow">EXPEDITION COMPLETE</div><h2>{summit?"YOU REACHED THE SUMMIT!":"THE CLIMB IS COMPLETE!"}</h2><p className="finish-score">{total.toLocaleString("en-US")}<span> / 7,000</span></p><p className="finish-copy">{summit?"What a legendary climb. You're a stat superstar.":(6500-total).toLocaleString("en-US")+" more points would have taken you to the summit."}</p><div className="result-grid">{dailyQuestions.map((q,i)=><div className="result-tile" key={q.id}><span>0{i+1}</span><strong>{attempts[q.id]?.score??0}</strong><small>PTS</small></div>)}</div><div className="finish-actions"><button className="primary-button" onClick={share}><Share2 size={16}/> {copied?"COPIED!":"SHARE RESULT"}</button><button className="secondary-button" onClick={()=>setPhase("home")}><Home size={16}/> HOME</button></div></section>}
   </div></MountainWorld>
  </>}
  <section className="pro-banner" id="pro"><div className="pro-spark"><Crown size={22}/></div><div><span className="eyebrow">LEVEL UP YOUR GAME</span><h3>MORE STATS. MORE OFTEN.</h3><p>Unlimited practice and category runs with STATLE PRO.</p></div><div className="pro-price"><strong>€2.99</strong><span>/ MONTH</span><button onClick={()=>alert("STATLE Pro (€2.99/month) is planned. Daily play stays free!")}>COMING SOON</button></div></section>
  <footer className="footer"><a className="footer-brand" href="#" onClick={e=>{e.preventDefault();setPhase("home");}}>STATLE<span>.</span></a><span>BUILT FOR THE CURIOUS.</span><span>© 2026 STATLE</span></footer>
 </main>;
}
