import csv
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from schemas import TopicBrief

ROOT = Path(__file__).resolve().parents[2]
AG = ROOT / "evals" / "agreement"
SHEET = AG / "grading_sheet.csv"
PACK = AG / "grading_pack.md"


def main() -> None:
    if SHEET.exists() and "--force" not in sys.argv:
        sys.exit(f"{SHEET.name} already exists (it may hold your grades). Use --force to overwrite.")

    with open(AG / "manifest.csv", encoding="utf-8-sig", newline="") as f:
        manifest = list(csv.DictReader(f))

    rows, pack = [], []
    for m in manifest:
        rub = ROOT / "evals" / "rubrics" / f"{m['topic']}.json"
        if not rub.exists():
            sys.exit(f"No rubric for topic '{m['topic']}'. Do Step 0 first.")
        brief = TopicBrief.model_validate_json(rub.read_text(encoding="utf-8"))
        text = (AG / m["file"]).read_text(encoding="utf-8").strip()

        pack.append(f"## {m['file']}  ({brief.title})\n")
        pack.append("> " + text.replace("\n", "\n> ") + "\n")
        for n, it in enumerate(brief.rubric, 1):
            pack.append(f"{n}. (w{it.weight}) {it.text}")
            rows.append([m["file"], m["topic"], m["source"], n, it.weight, it.text, ""])
        pack.append("\n---\n")

    with open(SHEET, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["file", "topic", "source", "item", "weight", "item_text", "human_status"])
        w.writerows(rows)
    PACK.write_text("\n".join(pack), encoding="utf-8")
    print(f"{len(manifest)} explanations, {len(rows)} items to grade")
    print(f"Fill the last column of {SHEET}; read the explanations in {PACK}")


if __name__ == "__main__":
    main()