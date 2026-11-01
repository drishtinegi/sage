import argparse
import csv
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from evaluator import evaluate
from schemas import TopicBrief

ROOT = Path(__file__).resolve().parents[2]
AG = ROOT / "evals" / "agreement"
OUT = AG / "results"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--limit", type=int, default=10, help="max new evaluations this run")
    args = ap.parse_args()

    OUT.mkdir(exist_ok=True)
    with open(AG / "manifest.csv", encoding="utf-8-sig", newline="") as f:
        manifest = list(csv.DictReader(f))

    done = 0
    for m in manifest:
        out = OUT / (m["file"].replace(".txt", "") + ".json")
        if out.exists():
            continue
        if done >= args.limit:
            break
        brief = TopicBrief.model_validate_json(
            (ROOT / "evals" / "rubrics" / f"{m['topic']}.json").read_text(encoding="utf-8")
        )
        text = (AG / m["file"]).read_text(encoding="utf-8")
        try:
            result = evaluate(brief, text)
        except RuntimeError as e:
            print(f"stopped at {m['file']}: {str(e)[:200]}")
            print("Run again later; finished files are kept.")
            break
        out.write_text(result.model_dump_json(indent=2), encoding="utf-8")
        done += 1
        print(f"ok {m['file']}")

    remaining = sum(
        1 for m in manifest if not (OUT / (m["file"].replace(".txt", "") + ".json")).exists()
    )
    print(f"{done} evaluated this run, {remaining} remaining")


if __name__ == "__main__":
    main()