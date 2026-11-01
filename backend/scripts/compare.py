import csv
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
AG = ROOT / "evals" / "agreement"
STATUSES = ["covered", "partial", "missing", "wrong"]
POINTS = {"covered": 1.0, "partial": 0.5, "missing": 0.0, "wrong": 0.0}


def pct(a: int, b: int) -> str:
    return f"{100 * a / b:.0f}% ({a}/{b})" if b else "n/a"


def main() -> None:
    with open(AG / "grading_sheet.csv", encoding="utf-8-sig", newline="") as f:
        sheet = list(csv.DictReader(f))

    rows, skipped_ungraded, skipped_noeval = [], set(), set()
    cache = {}
    for r in sheet:
        h = r["human_status"].strip().lower()
        if h not in STATUSES:
            skipped_ungraded.add(r["file"])
            continue
        res_file = AG / "results" / (r["file"].replace(".txt", "") + ".json")
        if not res_file.exists():
            skipped_noeval.add(r["file"])
            continue
        if r["file"] not in cache:
            data = json.loads(res_file.read_text(encoding="utf-8"))
            cache[r["file"]] = {i["item"]: i for i in data["items"]}
        ev = cache[r["file"]].get(int(r["item"]))
        if not ev:
            continue
        rows.append({**r, "human": h, "model": ev["status"], "evidence": ev["evidence"], "note": ev["note"]})

    if skipped_ungraded:
        print(f"Not fully graded, skipped: {sorted(skipped_ungraded)}")
    if skipped_noeval:
        print(f"No evaluator result yet, skipped: {sorted(skipped_noeval)}")
    if not rows:
        sys.exit("Nothing to compare.")

    agree = sum(r["human"] == r["model"] for r in rows)
    merge = lambda s: "covered" if s == "partial" else s
    lenient = sum(merge(r["human"]) == merge(r["model"]) for r in rows)
    print(f"\nItems compared: {len(rows)} from {len(cache)} explanations")
    print(f"EXACT agreement (PRD target 75%): {pct(agree, len(rows))}")
    print(f"Lenient (covered and partial treated as the same): {pct(lenient, len(rows))}")

    for key, title in (("topic", "By topic"), ("source", "By source")):
        groups = defaultdict(list)
        for r in rows:
            groups[r[key]].append(r["human"] == r["model"])
        print(f"\n{title}:")
        for k, v in sorted(groups.items()):
            print(f"  {k:<12} {pct(sum(v), len(v))}")

    print("\nBy the human's status:")
    for s in STATUSES:
        sub = [r for r in rows if r["human"] == s]
        print(f"  {s:<8} {pct(sum(r['model'] == s for r in sub), len(sub))}")

    print("\nConfusion (rows = human, columns = evaluator):")
    print(f"{'':<9}" + "".join(f"{s:>9}" for s in STATUSES))
    conf = Counter((r["human"], r["model"]) for r in rows)
    for h in STATUSES:
        print(f"{h:<9}" + "".join(f"{conf[(h, m)]:>9}" for m in STATUSES))

    # per-explanation weighted score, human vs evaluator
    per = defaultdict(lambda: [0.0, 0.0, 0.0])
    for r in rows:
        w = int(r["weight"])
        per[r["file"]][0] += w
        per[r["file"]][1] += w * POINTS[r["human"]]
        per[r["file"]][2] += w * POINTS[r["model"]]
    diffs = []
    print("\nScore per explanation (human / evaluator):")
    for f, (tot, h, m) in sorted(per.items()):
        hs, ms = 100 * h / tot, 100 * m / tot
        diffs.append(abs(hs - ms))
        print(f"  {f:<28} {hs:5.0f}% / {ms:5.0f}%")
    print(f"Average score difference: {sum(diffs) / len(diffs):.1f} points")

    dis = [r for r in rows if r["human"] != r["model"]]
    with open(AG / "disagreements.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["file", "item", "item_text", "human", "evaluator", "evaluator_quote", "evaluator_note", "who_is_right"])
        for r in dis:
            w.writerow([r["file"], r["item"], r["item_text"], r["human"], r["model"], r["evidence"], r["note"], ""])
    print(f"\n{len(dis)} disagreements written to {AG / 'disagreements.csv'}")


if __name__ == "__main__":
    main()