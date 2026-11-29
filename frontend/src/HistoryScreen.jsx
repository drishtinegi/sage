import { useEffect, useMemo, useState } from "react";
import { api } from "./api";
import Beginner from "./components/Beginner";

function Trend({ scores }) {
  const w = 240, h = 70, p = 10, n = scores.length;
  const x = (i) => (n === 1 ? w / 2 : p + (i * (w - 2 * p)) / (n - 1));
  const y = (s) => h - p - (s / 100) * (h - 2 * p);
  const d = scores.map((s, i) => `${i ? "L" : "M"}${x(i)},${y(s)}`).join(" ");
  return (
    <svg className="trend" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Scores: ${scores.map(Math.round).join(", ")} percent`}>
      {n > 1 && <path d={d} />}
      {scores.map((s, i) => <circle key={i} cx={x(i)} cy={y(s)} r="4.5" />)}
    </svg>
  );
}

export default function HistoryScreen({ onOpenReport, onStart }) {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => { api.history().then(setRows).catch((e) => { setError(e.message); setRows([]); }); }, []);

  const { stats, topics } = useMemo(() => {
    const list = rows || [];
    const by = {};
    [...list].reverse().forEach((r) => { (by[r.topic_id] ||= { title: r.topic_title, items: [] }).items.push(r); });
    const groups = Object.values(by);
    const avg = list.length ? list.reduce((a, r) => a + r.score, 0) / list.length : 0;
    const improved = groups.filter((g) => g.items.length > 1 && g.items[g.items.length - 1].score > g.items[0].score).length;
    return { stats: { total: list.length, topics: groups.length, avg: Math.round(avg), improved }, topics: groups };
  }, [rows]);

  return (
    <div className="page">
      <section className="report-hero">
        <p className="eyebrow">My learning</p>
        <h1>Your Learning Journey</h1>
        <p>Every explanation brings you closer to mastering a concept.</p>
      </section>

      {error && <p className="error">{error}</p>}
      {rows === null && <div className="skeleton" style={{ height: 120 }} />}

      {rows !== null && rows.length === 0 && (
        <div className="empty">
          <Beginner mood="curious" size={72} />
          <h3>Your learning journey starts here.</h3>
          <p>You haven't finished a session in this browser yet.</p>
          <button className="btn" onClick={onStart}>Start your first session</button>
        </div>
      )}

      {rows !== null && rows.length > 0 && (
        <>
          <div className="stats">
            <div className="stat"><b>{stats.total}</b><span>Total sessions</span></div>
            <div className="stat"><b>{stats.topics}</b><span>Topics explored</span></div>
            <div className="stat"><b>{stats.avg}%</b><span>Average score</span></div>
            <div className="stat"><b>{stats.improved}</b><span>Improved topics</span></div>
          </div>

          <h2 className="section-title">Score comparison</h2>
          <p className="section-sub">Your scores across attempts, oldest to newest.</p>
          <div className="attempt-grid" style={{ marginBottom: 30 }}>
            {topics.map((g) => (
              <div className="trend-card" key={g.title}>
                <strong>{g.title}</strong>
                <Trend scores={g.items.map((i) => i.score)} />
                <div className="trend-scores">{g.items.map((i) => `${Math.round(i.score)}%`).join("  →  ")}</div>
              </div>
            ))}
          </div>

          <h2 className="section-title">Past attempts</h2>
          <div className="attempt-grid" style={{ marginTop: 14 }}>
            {rows.map((h) => (
              <button key={h.session_id} className="attempt" onClick={() => onOpenReport(h).catch((e) => setError(e.message))}>
                <div className="attempt-top">
                  <span className="attempt-name">{h.topic_title}</span>
                  <span className="badge plain">Completed</span>
                </div>
                <div className="attempt-meta">
                  <span>Attempt {h.attempt}{h.ended_at ? ` · ${new Date(h.ended_at + "Z").toLocaleDateString()}` : ""}</span>
                  <b>{Math.round(h.score)}%</b>
                </div>
                <div className="progress"><span style={{ width: `${Math.round(h.score)}%` }} /></div>
                <span className="link" style={{ display: "inline-block", marginTop: 10, fontSize: 13.5 }}>View report →</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}