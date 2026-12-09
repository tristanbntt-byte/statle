"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Check, CircleHelp, Crown, Flag, Flame, Info, RotateCcw, Share2, Sparkles, Volume2, VolumeX, Zap, Mountain, Timer } from "lucide-react";
import { dailyQuestions } from "@/data/daily-questions";
import { formatAnswer, scoreGuess } from "@/lib/scoring";

type Attempt = { guess: number; score: number; timedOut?: boolean };
const QUESTION_SECONDS = 20;
const SUMMIT_SCORE = 6500;

function playArcadeTone(frequency = 620) {
  try {
    const context = new window.AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.035, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.11);
    oscillator.connect(gain); gain.connect(context.destination);
    oscillator.start(); oscillator.stop(context.currentTime + 0.11);
    oscillator.onended = () => void context.close();
  } catch { /* Audio is optional. */ }
}

function todayLabel() {
  return new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
}

function MountainClimb({ score, completed }: { score: number; completed: number }) {
  const progress = Math.min(1, score / SUMMIT_SCORE);
  const x = 7 + progress * 84;
  const y = 9 + progress * 67;
  return (
    <section className="mountain-panel" aria-label={`Mountain progress: ${score} of 6,500 points to the summit`}>
      <div className="mountain-heading">
        <div><span className="eyebrow"><Mountain size={13} /> THE STAT SUMMIT</span><strong>{score.toLocaleString("en-US")} <small>/ 6,500 PTS</small></strong></div>
        <div className={score >= SUMMIT_SCORE ? "summit-status reached" : "summit-status"}>{score >= SUMMIT_SCORE ? "SUMMIT REACHED" : `${Math.max(0, SUMMIT_SCORE - score).toLocaleString("en-US")} TO GO`}</div>
      </div>
      <div className="mountain-scene">
        <svg className="mountain-art" viewBox="0 0 700 250" role="img" aria-label="Pixel-art mountain shaped like a rising statistical chart">
          <defs><pattern id="graphGrid" width="35" height="25" patternUnits="userSpaceOnUse"><path d="M 35 0 L 0 0 0 25" fill="none" stroke="#a9d94c" strokeOpacity=".16" strokeWidth="1"/></pattern></defs>
          <rect width="700" height="250" fill="url(#graphGrid)"/>
          <path d="M0 235 L95 205 L160 210 L245 154 L315 168 L390 104 L465 120 L560 34 L700 0 L700 250 L0 250Z" fill="#26351f" stroke="#789b42" strokeWidth="3" shapeRendering="crispEdges"/>
          <path d="M0 235 L95 205 L160 210 L245 154 L315 168 L390 104 L465 120 L560 34 L700 0" fill="none" stroke="#c8f169" strokeWidth="4" strokeDasharray="9 7" shapeRendering="crispEdges"/>
          <path d="M0 245 L95 215 L160 220 L245 164 L315 178 L390 114 L465 130 L560 44 L700 10" fill="none" stroke="#a9d94c" strokeOpacity=".35" strokeWidth="2" strokeDasharray="3 7"/>
          <path d="M0 250 L700 250" stroke="#718a4b" strokeWidth="3"/>
          <g fill="#c8f169" fontFamily="monospace" fontSize="11"><text x="12" y="226">BASE CAMP</text><text x="575" y="22">6,500</text><text x="575" y="36">SUMMIT</text></g>
          <g stroke="#c8f169" strokeOpacity=".55" strokeWidth="1" strokeDasharray="3 5"><path d="M100 210V250"/><path d="M200 182V250"/><path d="M300 165V250"/><path d="M400 110V250"/><path d="M500 85V250"/><path d="M600 25V250"/></g>
          <g fill="#a9d94c" opacity=".8"><rect x="83" y="198" width="7" height="7"/><rect x="230" y="145" width="7" height="7"/><rect x="375" y="95" width="7" height="7"/><rect x="548" y="25" width="7" height="7"/></g>
          <path d="M610 22V-4" stroke="#f0f3e9" strokeWidth="3"/><path d="M610 -4L638 4L610 12Z" fill="#ff9e57"/>
        </svg>
        <div className="climber" style={{ left: `${x}%`, bottom: `${y}%` }} aria-label="Your climber position"><span>▲</span><i /></div>
        <div className="climb-axis"><span>0</span><span>1,000</span><span>2,500</span><span>4,000</span><span>6,500 PTS</span></div>
      </div>
      <div className="mountain-foot"><span><Flag size={12}/> {completed}/7 CHECKPOINTS CLEARED</span><span>{score >= SUMMIT_SCORE ? "YOU MADE IT." : "EVERY POINT CLIMBS."}</span></div>
    </section>
  );
}

export default function StatleGame() {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [attempts, setAttempts] = useState<Record<number, Attempt>>({});
  const [revealed, setRevealed] = useState(false);
  const [sound, setSound] = useState(false);
  const [showHow, setShowHow] = useState(false);
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS);
  const question = dailyQuestions[index];
  const attempt = attempts[question.id];
  const totalScore = useMemo(() => Object.values(attempts).reduce((sum, item) => sum + item.score, 0), [attempts]);
  const completed = Object.keys(attempts).length;
  const isFinished = completed === dailyQuestions.length;
  const pct = attempt ? Math.max(0, Math.min(100, (attempt.score / 1000) * 100)) : 0;
  const summitReached = totalScore >= SUMMIT_SCORE;

  useEffect(() => {
    if (attempt || revealed) return;
    setTimeLeft(QUESTION_SECONDS);
    const interval = window.setInterval(() => {
      setTimeLeft((remaining) => {
        if (remaining <= 1) {
          window.clearInterval(interval);
          setAttempts((current) => current[question.id] ? current : { ...current, [question.id]: { guess: 0, score: 0, timedOut: true } });
          setRevealed(true);
          return 0;
        }
        return remaining - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [index, question.id, attempt, revealed]);

  function submitGuess(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const guess = Number(value.replace(",", "."));
    if (!value.trim() || !Number.isFinite(guess) || guess < 0 || attempt || timeLeft <= 0) return;
    const score = scoreGuess(guess, question.answer);
    setAttempts((current) => ({ ...current, [question.id]: { guess, score } }));
    setRevealed(true);
    if (sound) playArcadeTone(score > 700 ? 880 : 420);
  }

  function goTo(next: number) {
    setIndex(next); setValue(""); setRevealed(Boolean(attempts[dailyQuestions[next].id]));
  }

  function restart() {
    setIndex(0); setValue(""); setAttempts({}); setRevealed(false); setTimeLeft(QUESTION_SECONDS);
  }

  async function shareResult() {
    const lines = dailyQuestions.map((q, i) => attempts[q.id] ? `${i + 1}. ${"🟩".repeat(Math.max(1, Math.round(attempts[q.id].score / 200)))} ${attempts[q.id].score}/1000` : `${i + 1}. ⬜ Not played`);
    const text = [`STATLE • ${totalScore.toLocaleString("en-US")} / 7,000`, ...lines, `Play STATLE: ${window.location.origin}`].join("\n");
    try {
      if (navigator.share) await navigator.share({ title: "My STATLE score", text });
      else { await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false), 2200); }
    } catch { /* User cancelled sharing. */ }
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="STATLE home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">STATLE</span></a>
        <div className="top-actions">
          <button className="icon-button" onClick={() => setShowHow((v) => !v)} aria-label="How to play"><CircleHelp size={18}/></button>
          <button className="icon-button" onClick={() => setSound((v) => !v)} aria-label={sound ? "Mute sound" : "Enable sound"}>{sound ? <Volume2 size={18}/> : <VolumeX size={18}/>}</button>
          <a className="pro-link" href="#pro"><Crown size={14}/> GO PRO</a>
        </div>
      </header>

      {showHow && <section className="how-panel"><button className="close-how" onClick={() => setShowHow(false)}>×</button><strong>HOW TO PLAY</strong><p>Seven niche statistics. You have 20 seconds to estimate each answer. The closer you are, the more points you earn.</p><p>Every point moves your climber toward the 6,500-point summit. A perfect run is worth 7,000.</p></section>}

      <section className="hero">
        <div className="eyebrow"><span className="live-dot"/> THE DAILY NUMBER EXPEDITION</div>
        <h1>SEVEN STATS.<br/><span>ONE SUMMIT.</span></h1>
        <p className="hero-copy">Beat the clock. Read the data. Climb the mountain.</p>
        <div className="date-stamp"><span className="date-line"/> {todayLabel().toUpperCase()} <span className="date-line"/></div>
      </section>

      <section className="game-wrap">
        <div className="game-meta">
          <div className="daily-tag"><Zap size={13} fill="currentColor"/> DAILY EXPEDITION <span className="demo-tag">DEMO SET</span></div>
          <div className="score-display"><span>YOUR SCORE</span><strong>{totalScore.toLocaleString("en-US")}<small> / 7,000</small></strong></div>
        </div>

        <MountainClimb score={totalScore} completed={completed}/>

        <div className="progress-row" aria-label={`${completed} of 7 questions completed`}>
          {dailyQuestions.map((q, i) => <button key={q.id} className={`progress-cell ${attempts[q.id] ? "done" : ""} ${i === index ? "active" : ""}`} onClick={() => goTo(i)} aria-label={`Go to question ${i + 1}`}><span>{String(i + 1).padStart(2, "0")}</span><i/></button>)}
        </div>

        {isFinished ? (
          <section className="finish-card">
            <div className="finish-icon"><Sparkles size={28}/></div>
            <div className="eyebrow">EXPEDITION COMPLETE</div>
            <h2>{summitReached ? "YOU REACHED THE SUMMIT." : "THE CLIMB IS COMPLETE."}</h2>
            <p className="finish-score">{totalScore.toLocaleString("en-US")}<span> / 7,000</span></p>
            <p className="finish-copy">{summitReached ? "A summit-worthy run. Your stats knowledge is seriously sharp." : `${(SUMMIT_SCORE - totalScore).toLocaleString("en-US")} more points would have taken you to the summit. Come back stronger.`}</p>
            <div className="result-grid">{dailyQuestions.map((q, i) => <div className="result-tile" key={q.id}><span>0{i + 1}</span><strong>{attempts[q.id].score}</strong><small>{attempts[q.id].timedOut ? "TIME" : "PTS"}</small></div>)}</div>
            <div className="finish-actions"><button className="primary-button" onClick={shareResult}><Share2 size={16}/> {copied ? "COPIED!" : "SHARE RESULT"}</button><button className="secondary-button" onClick={restart}><RotateCcw size={16}/> CLIMB AGAIN</button></div>
          </section>
        ) : (
          <section className="question-card">
            <div className="question-topline"><span>CHECKPOINT {String(index + 1).padStart(2, "0")} <b>/ 07</b></span><span className={`difficulty ${question.difficulty.toLowerCase()}`}>{question.difficulty}</span></div>
            <div className="category-row"><span className="category-icon"><BarChart3 size={15}/></span><span>{question.category}</span><span className="niche-tag">NICHE DATA</span></div>
            <h2>{question.prompt}</h2>
            <p className="hint"><Info size={14}/> {question.hint}</p>

            {!attempt ? (
              <>
                <div className={`timer-row ${timeLeft <= 5 ? "urgent" : ""}`}>
                  <div className="timer-label"><Timer size={15}/> TIME TO ESTIMATE</div>
                  <strong>{String(timeLeft).padStart(2, "0")}<small> SEC</small></strong>
                  <div className="timer-track"><div style={{ width: `${(timeLeft / QUESTION_SECONDS) * 100}%` }}/></div>
                </div>
                <form className="guess-form" onSubmit={submitGuess}>
                  <label htmlFor="guess">YOUR ESTIMATE</label>
                  <div className="input-row"><input id="guess" type="number" inputMode="decimal" min="0" step="any" placeholder="Enter your guess…" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off"/><span className="unit-label">{question.unit}</span></div>
                  <button className="primary-button submit-button" type="submit" disabled={!value.trim() || !Number.isFinite(Number(value.replace(",", ".")))}><span>LOCK IN GUESS</span><ArrowRight size={17}/></button>
                </form>
              </>
            ) : (
              <div className={`reveal-panel ${revealed ? "show" : ""}`}>
                <div className="reveal-heading"><span>{attempt.timedOut ? "TIME EXPIRED" : "THE REVEAL"}</span><span className="points-pill"><Zap size={13} fill="currentColor"/> +{attempt.score} PTS</span></div>
                <div className="answer-number">{formatAnswer(question.answer, question.decimals ?? 0)} <small>{question.unit}</small></div>
                <div className="guess-comparison"><span>{attempt.timedOut ? "NO ESTIMATE SUBMITTED" : <>YOUR GUESS <b>{formatAnswer(attempt.guess, 2)}</b></>}</span><span className="distance">{attempt.timedOut ? "0 POINTS" : attempt.guess === question.answer ? <Check size={14}/> : attempt.guess > question.answer ? <ArrowDownRight size={14}/> : <ArrowUpRight size={14}/>} {!attempt.timedOut && `${Math.abs(attempt.guess - question.answer).toLocaleString("en-US", { maximumFractionDigits: 2 })} away`}</span></div>
                <div className="score-track"><div className="score-fill" style={{ width: `${pct}%` }}/></div>
                <p className="explanation">{question.explanation}</p>
                <a className="source-link" href={question.sourceUrl} target="_blank" rel="noreferrer">SOURCE: {question.sourceLabel} <ArrowUpRight size={13}/></a>
                <button className="primary-button next-button" onClick={() => index < dailyQuestions.length - 1 ? goTo(index + 1) : setIndex(0)}>{index === dailyQuestions.length - 1 ? "VIEW RESULTS" : "NEXT CHECKPOINT"} <ArrowRight size={17}/></button>
              </div>
            )}
            <div className="card-footer"><span><Flame size={14}/> EVERY GUESS MOVES YOU.</span><span>MAX 1,000 PTS</span></div>
          </section>
        )}

        <div className="below-game"><span>20 SECONDS. NO SECOND CHANCES.</span><span>EST. 2026 <i>✳</i></span></div>
      </section>

      <section className="pro-banner" id="pro"><div className="pro-spark"><Crown size={22}/></div><div><span className="eyebrow">LEVEL UP YOUR GAME</span><h3>MORE STATS. MORE OFTEN.</h3><p>Unlimited practice and category runs with STATLE PRO.</p></div><div className="pro-price"><strong>€2.99</strong><span>/ MONTH</span><button onClick={() => alert("STATLE Pro is coming soon. Daily play stays free!")}>COMING SOON</button></div></section>

      <footer className="footer"><a className="footer-brand" href="#">STATLE<span>.</span></a><span>BUILT FOR THE CURIOUS.</span><span>© 2026 STATLE</span></footer>
    </main>
  );
}
