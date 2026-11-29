import { useEffect, useState } from "react";
import { ChevronDown, Download, Printer, RotateCcw, History } from "lucide-react";
import { api } from "./api";

const LABEL = { covered: "Covered", partial: "Partly covered", missing: "Missing", wrong: "Wrong" };
const ENDED = {
  "student tapped finish": "You tapped Finish",
  "all items covered": "Everything was covered",
  "turn cap": "The turn limit was reached",
};

function Donut({ value }) {
  const r = 54, c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="donut" role="img" aria-label={`Score ${Math.round(v)} percent`}>
      <svg viewBox="0 0 130 130">
        <defs>
          <linearGradient id="dg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D977D6" /><stop offset="100%" stopColor="#7C9CF5" />
          </linearGradient>
        </defs>
        <circle className="donut-bg" cx="65" cy="65" r={r} />
        <circle className="donut-fg" cx="65" cy="65" r={r} strokeDasharray={`${(c * v) / 100} ${c}`} transform="rotate(-90 65 65)" />
      </svg>
      <b>{Math.round(v)}%</b>
    </div>
  );
}

function scoreLabel(s) {
  if (s >= 85) return "Excellent!";
  if (s >= 65) return "Good work!";
  if (s >= 40) return "Good start!";
  return "Keep going!";
}

function Item({ it }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={`acc ${it.status}`}>
      <button className="acc-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className={`badge ${it.status}`}>{LABEL[it.status]}</span>
        <span className="acc-title">{it.text}</span>
        <ChevronDown size={18} className={open ? "rot" : ""} />
      </button>
      <div className={`acc-body ${open ? "open" : ""}`}>
        <div>
          <div className="acc-inner">
            <p className="hint">Importance {it.weight} of 3</p>
            {it.evidence ? <p className="quote">You said: "{it.evidence}"</p> : <p className="note">You didn't say anything about this.</p>}
            {it.note && <p className="note">{it.note}</p>}
          </div>
        </div>
      </div>
    </li>
  );
}

function FeedbackForm({ sessionId }) {
  const [q, setQ] = useState(0);
  const [r, setR] = useState(0);
  const [comment, setComment] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      await api.sendFeedback(sessionId, { question_rating: q, report_rating: r, comment });
      setDone(true);
    } catch (err) {
      setError(err.message);
    }
  }

  if (done) return <p className="hint sec">Thank you for the feedback!</p>;
  const rate = (val, set, label) => (
    <span className="rate" role="group" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button type="button" key={n} className={val === n ? "on" : ""} onClick={() => set(n)}>{n}</button>
      ))}
    </span>
  );
  return (
    <form onSubmit={submit} className="card sec no-print">
      <h3 className="section-title" style={{ fontSize: 18 }}>Quick feedback (1 = poor, 5 = great)</h3>
      <p style={{ margin: "10px 0" }}>Were the beginner's questions natural? {rate(q, setQ, "Question rating")}</p>
      <p style={{ margin: "10px 0" }}>Did the report match how you think you did? {rate(r, setR, "Report rating")}</p>
      <textarea className="input" rows={2} placeholder="Anything confusing or wrong? (optional)" value={comment} onChange={(e) => setComment(e.target.value)} />
      <button className="btn sm" style={{ marginTop: 10 }} disabled={!q || !r}>Send feedback</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

function toMarkdown(report, plan) {
  const L = [`# Explain-Back report: ${report.topic_title}`, "", `Score: ${Math.round(report.score)}%`, `Attempt: ${report.attempt}`, ""];
  if (plan) L.push(plan.summary, "");
  L.push("## Item by item", "");
  report.items.forEach((i) => {
    L.push(`- **${LABEL[i.status]}**: ${i.text}`);
    if (i.evidence) L.push(`  - You said: "${i.evidence}"`);
    if (i.note) L.push(`  - ${i.note}`);
  });
  if (plan?.misconceptions?.length) {
    L.push("", "## Misconceptions to fix", "");
    plan.misconceptions.forEach((m) => L.push(`- ${m.belief} (you said: "${m.evidence}")`));
  }
  if (plan?.steps?.length) {
    L.push("", "## Revision plan", "");
    plan.steps.forEach((s, n) => L.push(`${n + 1}. ${s.text}`, `   - ${s.why}`, `   - Try this: ${s.practice_prompt}`));
  }
  return L.join("\n");
}

function download(name, text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/markdown" }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export default function ReportScreen({ report, onRetry, onHistory, onHome }) {
  const [plan, setPlan] = useState(null);
  const [planErr, setPlanErr] = useState("");
  const [planLoading, setPlanLoading] = useState(true);
  const [retrying, setRetrying] = useState(false);
  const [retryErr, setRetryErr] = useState("");

  function loadPlan() {
    setPlanLoading(true);
    setPlanErr("");
    api.getPlan(report.session_id)
      .then(setPlan)
      .catch((e) => setPlanErr(e.message))
      .finally(() => setPlanLoading(false));
  }
  useEffect(loadPlan, [report.session_id]);

  const score = Math.round(report.score);
  const counts = report.items.reduce((a, i) => ({ ...a, [i.status]: (a[i.status] || 0) + 1 }), {});
  const gaps = report.items.filter((i) => i.status !== "covered");
  const covered = report.items.filter((i) => i.status === "covered");
  const byPos = Object.fromEntries(report.items.map((i) => [i.position, i]));
  const d = report.previous_score != null ? score - Math.round(report.previous_score) : null;

  return (
    <div className="page">
      <section className="report-hero">
        <p className="eyebrow">Your learning intelligence report</p>
        <h1>Your session is complete!</h1>
        <p>Here's what you understood, where you struggled, and what to improve next.</p>
        <div className="chips-row">
          <span className="badge plain">{report.topic_title}</span>
          <span className="badge plain">Attempt {report.attempt}</span>
          <span className="badge plain">{ENDED[report.ended_by] || report.ended_by}</span>
        </div>
      </section>

      <div className="grid-2">
        <section className="card score-card">
          <Donut value={score} />
          <div className="score-label">{scoreLabel(score)}</div>
          {report.attempt > 1 && d !== null && (
            <p className="compare">
              {d > 0 ? `Up ${d} points` : d < 0 ? `Down ${-d} points` : "Same score"} from {Math.round(report.previous_score)}%
              {report.fixed.length > 0 && `, ${report.fixed.length} gap${report.fixed.length > 1 ? "s" : ""} closed`}
            </p>
          )}
        </section>
        <section className="card">
          <h2 className="section-title">Summary</h2>
          {planLoading && <><div className="skeleton" style={{ height: 14, marginBottom: 10 }} /><div className="skeleton" style={{ height: 14, marginBottom: 10 }} /><div className="skeleton" style={{ height: 14, width: "70%" }} /></>}
          {plan && <p>{plan.summary}</p>}
          {planErr && (
            <p className="error">{planErr} <button className="link" onClick={loadPlan}>Try again</button></p>
          )}
        </section>
      </div>

      <section className="sec">
        <h2 className="section-title">How well did you explain it?</h2>
        <p className="section-sub">Open any checkpoint to see your own words and what was missing.</p>
        <div className="counts">
          {Object.entries(counts).map(([k, v]) => <span key={k} className={`badge ${k}`}>{v} {LABEL[k].toLowerCase()}</span>)}
        </div>
        <ul className="acc-list">
          {[...gaps, ...covered].map((it) => <Item key={it.position} it={it} />)}
        </ul>
      </section>

      {covered.length > 0 && (
        <section className="sec">
          <h2 className="section-title">What you explained well</h2>
          <div className="tinted ok cards-col">
            {covered.map((it) => (
              <div className="mini" key={it.position}>
                <h4>{it.text}</h4>
                {it.evidence && <p className="quote">You said: "{it.evidence}"</p>}
                {it.note && <p className="note">{it.note}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {plan && plan.steps.length > 0 && (
        <section className="sec">
          <h2 className="section-title">Let's strengthen these areas</h2>
          <div className="tinted gap cards-col">
            {plan.steps.map((s) => (
              <div className="mini" key={s.position}>
                <span className={`badge ${s.status}`}>{LABEL[s.status]}</span>
                <h4 style={{ marginTop: 8 }}>{s.text}</h4>
                <p className="note"><b>Why it matters:</b> {s.why}</p>
                {byPos[s.position]?.evidence && <p className="quote">You said: "{byPos[s.position].evidence}"</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {plan && (
        <section className="sec">
          <h2 className="section-title">Misconceptions to fix</h2>
          {plan.misconceptions.length === 0 ? (
            <p className="note">Great! No major misconceptions were identified.</p>
          ) : (
            <div className="tinted bad cards-col">
              {plan.misconceptions.map((m, i) => (
                <div className="mini" key={i}>
                  <h4>{m.belief}</h4>
                  <p className="quote">You said: "{m.evidence}"</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {plan && plan.steps.length > 0 && (
        <section className="sec">
          <h2 className="section-title">Your next learning steps</h2>
          <p className="section-sub">In priority order. Try each practice prompt out loud or in writing.</p>
          <div className="cards-col">
            {plan.steps.map((s, n) => (
              <div className="step" key={s.position}>
                <div className="step-n">{n + 1}</div>
                <div className="step-body">
                  <span className="hint">Priority {n + 1} · {s.kind}</span>
                  <h4>{s.text}</h4>
                  <p className="practice"><b>Try this:</b> {s.practice_prompt}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <FeedbackForm sessionId={report.session_id} />

      {retryErr && <p className="error">{retryErr}</p>}
      <div className="actions no-print">
        <button className="btn" disabled={retrying} onClick={async () => {
          setRetrying(true); setRetryErr("");
          try { await onRetry(); } catch (e) { setRetryErr(e.message); setRetrying(false); }
        }}><RotateCcw size={16} /> {retrying ? "Starting..." : "Retry this topic"}</button>
        <button className="btn ghost" onClick={onHistory}><History size={16} /> View learning history</button>
        <button className="btn ghost" onClick={() => download(`explain-back-${report.topic_title.replace(/\W+/g, "-").toLowerCase()}.md`, toMarkdown(report, plan))}>
          <Download size={16} /> Download Markdown
        </button>
        <button className="btn ghost" onClick={() => window.print()}><Printer size={16} /> Print / Save as PDF</button>
        <button className="btn ghost" onClick={onHome}>Return home</button>
      </div>
    </div>
  );
}