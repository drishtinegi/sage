export default function Beginner({ mood = "curious", size = 96 }) {
    const brows =
      mood === "confused"
        ? ["M36 42 Q46 34 56 44", "M66 44 Q76 40 84 44"]
        : null;
    const mouth =
      mood === "confused" ? "M50 80 Q55 75 60 80 T70 80" :
      mood === "listening" ? "M55 78 Q60 82 65 78" :
      "M50 76 Q60 86 70 76";
  
    return (
      <div className={`beginner ${mood}`} style={{ width: size, height: size }} aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <line className="bg-line" x1="60" y1="16" x2="60" y2="28" />
          <circle className="bg-ant" cx="60" cy="12" r="6" />
          <rect className="bg-ear" x="10" y="52" width="12" height="22" rx="6" />
          <rect className="bg-ear" x="98" y="52" width="12" height="22" rx="6" />
          <rect className="bg-head" x="20" y="28" width="80" height="70" rx="32" />
          <ellipse className="bg-eye" cx="46" cy="60" rx="7" ry="8" />
          <ellipse className="bg-eye" cx="74" cy="60" rx="7" ry="8" />
          <circle className="bg-shine" cx="48" cy="57" r="2.2" />
          <circle className="bg-shine" cx="76" cy="57" r="2.2" />
          <circle className="bg-cheek" cx="36" cy="76" r="6" />
          <circle className="bg-cheek" cx="84" cy="76" r="6" />
          {brows && brows.map((d, i) => <path key={i} className="bg-brow" d={d} />)}
          <path className="bg-mouth" d={mouth} />
        </svg>
        {mood === "confused" && <span className="q">?</span>}
        {mood === "listening" && <span className="waves"><i /><i /><i /></span>}
      </div>
    );
  }