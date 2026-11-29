import { Sparkles, Moon, Sun } from "lucide-react";

export default function Navbar({ screen, onHome, onHistory, theme, onToggleTheme }) {
  return (
    <nav className="nav no-print" aria-label="Main">
      <div className="nav-in">
        <button className="brand" onClick={onHome} aria-label="Explain-Back home">
          <span className="brand-mark"><Sparkles size={18} /></span>
          <span>Explain-Back</span>
        </button>
        <div className="nav-links">
          <button className={`nav-link ${screen === "home" ? "on" : ""}`} onClick={onHome}>Home</button>
          <button className={`nav-link ${screen === "history" ? "on" : ""}`} onClick={onHistory}>My learning</button>
          <button className="icon-btn" onClick={onToggleTheme} title="Toggle dark mode" aria-label="Toggle dark mode">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
}