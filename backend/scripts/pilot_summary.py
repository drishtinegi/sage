import csv
import statistics as st
from pathlib import Path

p = Path(__file__).resolve().parents[2] / "evals" / "pilot" / "results.csv"
rows = list(csv.DictReader(open(p, encoding="utf-8-sig")))

if not rows:
    raise SystemExit("No student rows yet. Add one row per student to results.csv first.")

f = lambda r, k: float(r[k])

gainX = [f(r, "post_X") - f(r, "pre_X") for r in rows]
gainY = [f(r, "post_Y") - f(r, "pre_Y") for r in rows]
diff = [x - y for x, y in zip(gainX, gainY)]

print(f"Students: {len(rows)}")
print(f"Practiced topic gain (out of 5): mean {st.mean(gainX):+.2f}")
print(f"Control topic gain:              mean {st.mean(gainY):+.2f}")
print(f"Difference (practice minus control): mean {st.mean(diff):+.2f}")
print(f"Students whose practice gain beat control gain: {sum(d > 0 for d in diff)}/{len(rows)}")
print(f"Question rating: mean {st.mean(f(r, 'question_rating') for r in rows):.1f} (target 4.0)")
print(f"Report rating:   mean {st.mean(f(r, 'report_rating') for r in rows):.1f}")