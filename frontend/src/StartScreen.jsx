import { useEffect, useRef, useState } from "react";
import { Database, Code, Cpu, Repeat, Network, GitBranch, Sparkles, Upload, X, FileText, ArrowRight } from "lucide-react";
import { api } from "./api";
import Beginner from "./components/Beginner";

const META = [
  [/normaliz|database|sql|index/i, Database, "Databases"],
  [/pointer|\bc\b/i, Code, "Programming"],
  [/schedul|process|memory|deadlock/i, Cpu, "Operating systems"],
  [/recurs|dynamic/i, Repeat, "Algorithms"],
  [/tcp|network|http|\brest\b/i, Network, "Networking"],
  [/tree|graph|sort|search/i, GitBranch, "Data structures"],
];
function meta(title) {
  for (const [re, Icon, cat] of META) if (re.test(title)) return { Icon, cat };
  return { Icon: Sparkles, cat: "Topic" };
}

const MAX_NOTES = 20000;

export default function StartScreen({ onStarted, onOpenReport, onHistory, paused, onResume }) {
  const [topics, setTopics] = useState([]);
  const [selected, setSelected] = useState(null);
  const [custom, setCustom] = useState("");
  const [notes, setNotes] = useState("");
  const [fileName, setFileName] = useState("");
  const [over, setOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState(null);
  const fileRef = useRef(null);

  useEffect(() => { api.listTopics().then(setTopics).catch((e) => setError(e.message)); }, []);
  useEffect(() => { api.history().then(setHistory).catch(() => setHistory([])); }, []);

  const topicTitle = custom.trim() || selected || "";
  const tooLong = notes.length > MAX_NOTES;
  const canStart = topicTitle.length >= 2 && !loading && !tooLong;

  async function readFile(file) {
    setError("");
    if (!file) return;
    if (!/\.(txt|md)$/i.test(file.name)) {
      setError("Only .txt and .md files are supported. You can also paste your notes.");
      return;
    }
    try {
      const text = await file.text();
      setNotes(text);
      setFileName(file.name);
    } catch {
      setError("Could not read that file. Try pasting the text instead.");
    }
  }

  async function start() {
    setLoading(true);
    setError("");
    try {
      const topic = await api.createTopic(topicTitle, notes.trim());
      const s = await api.createSession(topic.id);
      onStarted({ ...s, topic_id: topic.id });
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  }

  const recent = (history || []).slice(0, 3);

  return (
    <div className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Your learning studio</p>
          <h1>You think you know it?<span>Prove you can explain it.</span></h1>
          <p>Teach a curious beginner. Discover what you really understand.</p>
        </div>
        <div className="hero-art"><Beginner mood="curious" size={170} /></div>
      </section>

      {paused && (
        <div className="resume">
          <span>You have an unfinished session on <b>{paused.topic_title}</b>.</span>
          <button className="btn sm" onClick={() => onResume().catch((e) => setError(e.message))}>Resume session</button>
        </div>
      )}

      <section className="card" aria-labelledby="pick">
        <h2 className="section-title" id="pick">What do you want to explain today?</h2>
        <p className="section-sub">Choose a topic and start teaching.</p>

        {topics.length > 0 && (
          <div className="topic-grid">
            {topics.map((t) => {
              const { Icon, cat } = meta(t.title);
              const on = !custom.trim() && selected === t.title;
              return (
                <button
                  key={t.id}
                  className={`topic-card ${on ? "on" : ""}`}
                  aria-pressed={on}
                  disabled={loading}
                  onClick={() => { setSelected(t.title); setCustom(""); }}
                >
                  <span className="topic-icon"><Icon size={19} /></span>
                  <span className="topic-name">{t.title}</span>
                  <span className="topic-cat">{cat}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="divider">Or bring your own topic</div>
        <input
          className="input"
          value={custom}
          onChange={(e) => { setCustom(e.target.value); if (e.target.value) setSelected(null); }}
          placeholder="e.g. Dynamic Programming, Operating Systems..."
          aria-label="Custom topic"
          disabled={loading}
        />

        <div
          className={`drop ${over ? "over" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setOver(true); }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); readFile(e.dataTransfer.files?.[0]); }}
        >
          <div className="drop-top">
            <span><FileText size={15} style={{ verticalAlign: "-2px" }} /> Paste your notes or drop a file</span>
            {fileName ? (
              <span className="file-chip">{fileName}
                <button onClick={() => { setNotes(""); setFileName(""); if (fileRef.current) fileRef.current.value = ""; }} aria-label="Remove file"><X size={13} /></button>
              </span>
            ) : (
              <button className="btn ghost sm" type="button" onClick={() => fileRef.current?.click()} disabled={loading}>
                <Upload size={14} /> Choose .txt or .md
              </button>
            )}
            <input ref={fileRef} type="file" accept=".txt,.md" hidden onChange={(e) => readFile(e.target.files?.[0])} />
          </div>
          <textarea
            className="input"
            rows={4}
            value={notes}
            onChange={(e) => { setNotes(e.target.value); setFileName(""); }}
            placeholder="Optional. If you add notes, the hidden checkpoints will come only from them."
            aria-label="Your notes"
            disabled={loading}
          />
          {notes && <p className="hint" style={{ marginTop: 6, color: tooLong ? "var(--err)" : undefined }}>{notes.length.toLocaleString()} / {MAX_NOTES.toLocaleString()} characters</p>}
        </div>

        {error && <p className="error" role="alert">{error}</p>}

        <div className="start-row">
          <button className="btn block grad" style={{ background: "var(--primary)", color: "#fff" }} onClick={start} disabled={!canStart}>
            {loading ? "Preparing your session..." : <>Start teaching <ArrowRight size={18} /></>}
          </button>
          {loading && <p className="hint" style={{ marginTop: 8, textAlign: "center" }}>New topics can take up to 30 seconds. Saved topics start at once.</p>}
        </div>
      </section>

      <section className="journey" aria-labelledby="journey">
        <div className="journey-head">
          <h2 className="section-title" id="journey" style={{ marginBottom: 0 }}>Your learning journey</h2>
          {recent.length > 0 && <button className="link" onClick={onHistory}>View all →</button>}
        </div>
        {history === null && <div className="skeleton" style={{ height: 96 }} />}
        {history !== null && recent.length === 0 && (
          <div className="empty">
            <Beginner mood="curious" size={64} />
            <h3>Your learning journey starts here.</h3>
            <p>Finish a session and it will show up here.</p>
          </div>
        )}
        <div className="attempt-grid">
          {recent.map((h) => (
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
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}