"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Check, ChevronLeft, CircleHelp, Crown, Flame, Info, RotateCcw, Share2, Sparkles, Volume2, VolumeX, Zap } from "lucide-react";
import { dailyQuestions } from "@/data/daily-questions";
import { formatAnswer, scoreGuess } from "@/lib/scoring";

type Attempt = { guess: number; score: number };

function playArcadeTone(frequency = 620) {
  try {
    const AudioContextClass = window.AudioContext;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.035, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.11);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.11);
    oscillator.onended = () => void context.close();
  } catch { /* Audio is an optional enhancement; gameplay remains silent if unavailable. */ }
}

function todayLabel() {
  return new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
}

export default function StatleGame() {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [attempts, setAttempts] = useState<Record<number, Attempt>>({});
  const [revealed, setRevealed] = useState(false);
  const [sound, setSound] = useState(false);
  const [showHow, setShowHow] = useState(false);
  const [copied, setCopied] = useState(false);
  const question = dailyQuestions[index];
  const attempt = attempts[question.id];
  const totalScore = useMemo(() => Object.values(attempts).reduce((sum, item) => sum + item.score, 0), [attempts]);
  const completed = Object.keys(attempts).length;
  const isFinished = completed === dailyQuestions.length;
  const pct = attempt ? Math.max(0, Math.min(100, (attempt.score / 1000) * 100)) : 0;

  function submitGuess(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const guess = Number(value.replace(",", "."));
    if (!value.trim() || !Number.isFinite(guess) || guess < 0 || attempt) return;
    const score = scoreGuess(guess, question.answer);
    setAttempts((current) => ({ ...current, [question.id]: { guess, score } }));
    setRevealed(true);
  }

  function goTo(next: number) {
    setIndex(next);
    setValue("");
    setRevealed(Boolean(attempts[dailyQuestions[next].id]));
  }

  function restart() {
    setIndex(0);
    setValue("");
    setAttempts({});
    setRevealed(false);
  }

  async function shareResult() {
    const lines = dailyQuestions.map((q, i) =>
      attempts[q.id]
        ? `${i + 1}. ${"🟩".repeat(Math.max(1, Math.round(attempts[q.id].score / 200)))} ${attempts[q.id].score}/1000`
        : `${i + 1}. ⬜ Not played`
    );
    const text = [
      `STATLE • ${totalScore.toLocaleString("en-US")} / 7,000`,
      ...lines,
      `Play STATLE: ${window.location.origin}`,
    ].join("\n");
    try {
      if (navigator.share) await navigator.share({ title: "My STATLE score", text });
      else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch { /* User cancelled the native share sheet. */ }
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="STATLE home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">STATLE</span></a>
        <div className="top-actions">
          <button className="icon-button" onClick={() => setShowHow((v) => !v)} aria-label="How to play"><CircleHelp size={18} /></button>
          <button className="icon-button" onClick={() => setSound((v) => !v)} aria-label={sound ? "Mute sound" : "Enable sound"}>{sound ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
          <a className="pro-link" href="#pro"><Crown size={14} /> GO PRO</a>
        </div>
      </header>

      {showHow && <section className="how-panel"><button className="close-how" onClick={() => setShowHow(false)}>×</button><strong>HOW TO PLAY</strong><p>Estimate the answer to each of the seven stats. The closer you are, the more points you earn — up to 1,000 per question.</p><p>Every answer is revealed with its source. Your daily score can reach 7,000.</p></section>}

      <section className="hero">
        <div className="eyebrow"><span className="live-dot" /> THE DAILY NUMBER GAME</div>
        <h1>SEVEN STATS.<br /><span>ONE SHOT.</span></h1>
        <p className="hero-copy">How close can you get? Take on today’s seven number challenges.</p>
        <div className="date-stamp"><span className="date-line" /> {todayLabel().toUpperCase()} <span className="date-line" /></div>
      </section>

      <section className="game-wrap">
        <div className="game-meta">
          <div className="daily-tag"><Zap size={13} fill="currentColor" /> DAILY CHALLENGE <span className="demo-tag">DEMO SET</span></div>
          <div className="score-display"><span>YOUR SCORE</span><strong>{totalScore.toLocaleString("en-US")}<small> / 7,000</small></strong></div>
        </div>

        <div className="progress-row" aria-label={`${completed} of 7 questions completed`}>
          {dailyQuestions.map((q, i) => <button key={q.id} className={`progress-cell ${attempts[q.id] ? "done" : ""} ${i === index ? "active" : ""}`} onClick={() => goTo(i)} aria-label={`Go to question ${i + 1}`}><span>{String(i + 1).padStart(2, "0")}</span><i /></button>)}
        </div>

        {isFinished ? (
          <section className="finish-card">
            <div className="finish-icon"><Sparkles size={28} /></div>
            <div className="eyebrow">CHALLENGE COMPLETE</div>
            <h2>THAT’S A WRAP.</h2>
            <p className="finish-score">{totalScore.toLocaleString("en-US")}<span> / 7,000</span></p>
            <p className="finish-copy">You made it through all seven stats. Every point counts.</p>
            <div className="result-grid">{dailyQuestions.map((q, i) => <div className="result-tile" key={q.id}><span>0{i + 1}</span><strong>{attempts[q.id].score}</strong><small>PTS</small></div>)}</div>
            <div className="finish-actions"><button className="primary-button" onClick={shareResult}><Share2 size={16} /> {copied ? "COPIED!" : "SHARE RESULT"}</button><button className="secondary-button" onClick={restart}><RotateCcw size={16} /> PLAY AGAIN</button></div>
          </section>
        ) : (
          <section className="question-card">
            <div className="question-topline"><span>QUESTION {String(index + 1).padStart(2, "0")} <b>/ 07</b></span><span className={`difficulty ${question.difficulty.toLowerCase()}`}>{question.difficulty}</span></div>
            <div className="category-row"><span className="category-icon"><BarChart3 size={15} /></span><span>{question.category}</span></div>
            <h2>{question.prompt}</h2>
            <p className="hint"><Info size={14} /> {question.hint}</p>

            {!attempt ? (
              <form className="guess-form" onSubmit={submitGuess}>
                <label htmlFor="guess">YOUR ESTIMATE</label>
                <div className="input-row"><input id="guess" type="number" inputMode="decimal" min="0" step="any" placeholder="Enter your guess…" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" /><span className="unit-label">{question.unit}</span></div>
                <button className="primary-button submit-button" type="submit" disabled={!value.trim() || !Number.isFinite(Number(value.replace(",", ".")))}><span>LOCK IN GUESS</span><ArrowRight size={17} /></button>
              </form>
            ) : (
              <div className={`reveal-panel ${revealed ? "show" : ""}`}>
                <div className="reveal-heading"><span>THE REVEAL</span><span className="points-pill"><Zap size={13} fill="currentColor" /> +{attempt.score} PTS</span></div>
                <div className="answer-number">{formatAnswer(question.answer, question.decimals ?? 0)} <small>{question.unit}</small></div>
                <div className="guess-comparison"><span>YOUR GUESS <b>{formatAnswer(attempt.guess, 2)}</b></span><span className="distance">{attempt.guess === question.answer ? <Check size={14} /> : attempt.guess > question.answer ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />} {Math.abs(attempt.guess - question.answer).toLocaleString("en-US", { maximumFractionDigits: 2 })} away</span></div>
                <div className="score-track"><div className="score-fill" style={{ width: `${pct}%` }} /></div>
                <p className="explanation">{question.explanation}</p>
                <a className="source-link" href={question.sourceUrl} target="_blank" rel="noreferrer">SOURCE: {question.sourceLabel} <ArrowUpRight size={13} /></a>
                <button className="primary-button next-button" onClick={() => index < dailyQuestions.length - 1 ? goTo(index + 1) : setIndex(0)}>{index === dailyQuestions.length - 1 ? "VIEW RESULTS" : "NEXT QUESTION"} <ArrowRight size={17} /></button>
              </div>
            )}
            <div className="card-footer"><span><Flame size={14} /> CLOSE COUNTS.</span><span>MAX 1,000 PTS</span></div>
          </section>
        )}

        <div className="below-game"><span>NO PRESSURE. JUST NUMBERS.</span><span>EST. 2026 <i>✳</i></span></div>
      </section>

      <section className="pro-banner" id="pro"><div className="pro-spark"><Crown size={22} /></div><div><span className="eyebrow">LEVEL UP YOUR GAME</span><h3>MORE STATS. MORE OFTEN.</h3><p>Unlimited practice and category runs with STATLE PRO.</p></div><div className="pro-price"><strong>€2.99</strong><span>/ MONTH</span><button onClick={() => alert("STATLE Pro is coming soon. Daily play stays free!")}>COMING SOON</button></div></section>

      <footer className="footer"><a className="footer-brand" href="#">STATLE<span>.</span></a><span>BUILT FOR THE CURIOUS.</span><span>© 2026 STATLE</span></footer>
    </main>
  );
}
