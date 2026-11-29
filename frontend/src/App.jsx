import { useEffect, useState } from "react";
import "./App.css";
import { api } from "./api";
import Navbar from "./components/Navbar";
import StartScreen from "./StartScreen";
import ChatScreen from "./ChatScreen";
import ReportScreen from "./ReportScreen";
import HistoryScreen from "./HistoryScreen";

const KEY = "eb_session";

function remember(id) {
  try { id ? localStorage.setItem(KEY, String(id)) : localStorage.removeItem(KEY); } catch { /* ignore */ }
}

export default function App() {
  const [screen, setScreen] = useState("loading"); // loading | home | chat | report | history
  const [session, setSession] = useState(null);
  const [report, setReport] = useState(null);
  const [paused, setPaused] = useState(null); // an active session the student left with Back
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("eb_theme") || "light"; } catch { return "light"; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("eb_theme", theme); } catch { /* ignore */ }
  }, [theme]);

  useEffect(() => {
    let id = null;
    try { id = localStorage.getItem(KEY); } catch { /* ignore */ }
    if (!id) return setScreen("home");
    api.getSession(id)
      .then(async (st) => {
        if (st.status === "finished") {
          setReport(await api.getReport(st.session_id));
          setSession({ session_id: st.session_id, topic_id: st.topic_id, topic_title: st.topic_title });
          setScreen("report");
        } else {
          setSession({ ...st, restored: true });
          setScreen("chat");
        }
      })
      .catch(() => { remember(null); setScreen("home"); });
  }, []);

  function begin(s) {
    remember(s.session_id);
    setPaused(null);
    setSession(s);
    setScreen("chat");
  }

  async function openReport(h) {
    const r = await api.getReport(h.session_id);
    setReport(r);
    setSession({ session_id: h.session_id, topic_id: h.topic_id, topic_title: h.topic_title });
    setScreen("report");
  }

  async function resume() {
    const st = await api.getSession(paused.session_id);
    if (st.status === "finished") {
      setPaused(null);
      return openReport(st);
    }
    setSession({ ...st, restored: true });
    setPaused(null);
    setScreen("chat");
  }

  function goHome() { setScreen("home"); }

  return (
    <>
      <Navbar
        screen={screen}
        onHome={goHome}
        onHistory={() => setScreen("history")}
        theme={theme}
        onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
      />
      <main className="shell">
        {screen === "loading" && <div className="page" style={{ paddingTop: 60 }}><div className="skeleton" style={{ height: 120 }} /></div>}

        {screen === "home" && (
          <StartScreen
            onStarted={begin}
            onOpenReport={openReport}
            onHistory={() => setScreen("history")}
            paused={paused}
            onResume={resume}
          />
        )}

        {screen === "history" && (
          <HistoryScreen onOpenReport={openReport} onStart={goHome} />
        )}

        {screen === "chat" && (
          <ChatScreen
            key={session.session_id}
            session={session}
            onBack={() => { setPaused({ session_id: session.session_id, topic_title: session.topic_title }); setScreen("home"); }}
            onReport={(r) => { setPaused(null); setReport(r); setScreen("report"); }}
          />
        )}

        {screen === "report" && (
          <ReportScreen
            report={report}
            onRetry={async () => {
              const s = await api.createSession(session.topic_id);
              begin({ ...s, topic_id: session.topic_id });
            }}
            onHistory={() => setScreen("history")}
            onHome={() => { remember(null); setScreen("home"); }}
          />
        )}
      </main>
    </>
  );
}