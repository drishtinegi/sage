import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Send, Mic, Sparkles } from "lucide-react";
import { api } from "./api";
import Beginner from "./components/Beginner";
import Modal from "./components/Modal";

export default function ChatScreen({ session, onReport, onBack }) {
  const restored = session.restored;
  const [messages, setMessages] = useState(
    restored ? session.messages : [{ role: "beginner", text: session.opening }]
  );
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [turn, setTurn] = useState(restored ? session.turn : 0);
  const [error, setError] = useState("");
  const [failedText, setFailedText] = useState(null);
  const [ended, setEnded] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const bottom = useRef(null);

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const last = messages[messages.length - 1];
  const mood = loading ? "listening" : turn > 0 && last?.role === "beginner" && !ended ? "confused" : "curious";
  const caption = {
    curious: ["Curious Beginner", "I'm listening! Teach me like I've never heard of this."],
    confused: ["Curious Beginner", "Hmm, I'm a little confused. Can you help me understand?"],
    listening: ["Curious Beginner", "Listening to your explanation..."],
  }[mood];

  async function send(text, isResend = false) {
    setError("");
    setFailedText(null);
    setLoading(true);
    if (!isResend) setMessages((m) => [...m, { role: "student", text }]);
    try {
      const d = await api.sendTurn(session.session_id, text);
      setMessages((m) => [...m, { role: "beginner", text: d.beginner }]);
      setTurn(d.turn);
      if (d.ended) setEnded(true);
    } catch (e) {
      setError(e.message);
      if (e.status !== 409) setFailedText(text);
      if (e.status === 409) setEnded(true);
    } finally {
      setLoading(false);
    }
  }

  function submit(e) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || loading || ended) return;
    setInput("");
    send(text);
  }

  function onKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) submit(e);
  }

  async function openReport() {
    setFinishing(true);
    setError("");
    try {
      const r = ended ? await api.getReport(session.session_id) : await api.finish(session.session_id);
      onReport(r);
    } catch (e) {
      setError(e.message);
      setFinishing(false);
      setConfirm(false);
    }
  }

  const pct = Math.min(100, (turn / session.turn_cap) * 100);

  return (
    <div className="page">
      <div className="arena-head">
        <div className="arena-title">
          <button className="icon-btn" onClick={onBack} title="Back to home (your session is saved)" aria-label="Back">
            <ArrowLeft size={18} />
          </button>
          <div>
            <h2>{session.topic_title}</h2>
            <span className="hint">Teaching arena</span>
          </div>
          <span className="status-pill">{ended ? "Session complete" : "Session active"}</span>
        </div>
        {!ended && (
          <button className="btn ghost sm" onClick={() => setConfirm(true)} disabled={loading || turn === 0}
            title={turn === 0 ? "Explain the topic first" : "Finish and get your report"}>
            Finish session →
          </button>
        )}
      </div>

      <div className="arena-meta"><span>Turn {turn} of {session.turn_cap}</span></div>
      <div className="progress" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${pct}%` }} />
      </div>

      <section className="card arena">
        <div className="arena-char">
          <Beginner mood={mood} size={72} />
          <div><strong>{caption[0]}</strong><span>{caption[1]}</span></div>
        </div>

        <div className="messages" aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>
              {m.role === "beginner" && <div className="avatar"><Sparkles size={15} /></div>}
              <div className="msg-body">
                <div className="msg-label">{m.role === "beginner" ? "Curious Beginner" : "You"}</div>
                <div className={`bubble ${m.role}`}>{m.text}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="msg beginner">
              <div className="avatar"><Sparkles size={15} /></div>
              <div className="msg-body">
                <div className="msg-label">Curious Beginner</div>
                <div className="bubble beginner typing"><i /><i /><i /></div>
              </div>
            </div>
          )}
          <div ref={bottom} />
        </div>

        {error && (
          <p className="error" style={{ margin: "0 18px 12px" }} role="alert">
            {error}{" "}
            {failedText && <button className="link" onClick={() => send(failedText, true)} disabled={loading}>Resend</button>}
          </p>
        )}

        {ended ? (
          <div className="arena-foot">
            <button className="btn" onClick={openReport} disabled={finishing}>
              {finishing ? "Generating your report..." : "See your report →"}
            </button>
          </div>
        ) : (
          <form className="composer" onSubmit={submit}>
            <textarea
              rows={3}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Explain it in your own words..."
              aria-label="Your explanation"
              disabled={loading}
            />
            <div className="composer-bar">
              <div className="composer-left">
                <button type="button" className="icon-btn" disabled title="Voice input isn't available yet" aria-label="Voice input (not available yet)">
                  <Mic size={17} />
                </button>
                <span className="hint">Enter to send · Shift+Enter for a new line</span>
              </div>
              <button className="btn sm" disabled={loading || !input.trim()}><Send size={15} /> Send</button>
            </div>
          </form>
        )}
      </section>

      <Modal
        open={confirm}
        title="Finish this session?"
        onClose={() => !finishing && setConfirm(false)}
        actions={
          <>
            <button className="btn ghost sm" onClick={() => setConfirm(false)} disabled={finishing}>Keep explaining</button>
            <button className="btn sm" onClick={openReport} disabled={finishing}>
              {finishing ? "Generating your report..." : "Finish and see report"}
            </button>
          </>
        }
      >
        <p>Finishing ends the conversation and shows your learning report, including the hidden checkpoints. You can't add more explanations afterwards.</p>
      </Modal>
    </div>
  );
}