import csv
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
AG = ROOT / "evals" / "agreement"
HOLD = {
    "rest_friend_4.txt", "vmemory_friend_2.txt", "bst_me_2.txt",
    "deadlocks_friend_1.txt", "git_me_1.txt",
}
RES = AG / (sys.argv[1] if len(sys.argv) > 1 else "results")

total = agree = 0
with open(AG / "grading_sheet.csv", encoding="utf-8-sig", newline="") as f:
    cache = {}
    for r in csv.DictReader(f):
        if r["file"] not in HOLD:
            continue
        h = r["human_status"].strip().lower()
        p = RES / (r["file"].replace(".txt", "") + ".json")
        if not h or not p.exists():
            continue
        if r["file"] not in cache:
            cache[r["file"]] = {i["item"]: i["status"] for i in json.loads(p.read_text(encoding="utf-8"))["items"]}
        m = cache[r["file"]].get(int(r["item"]))
        if m:
            total += 1
            agree += h == m
print(f"{RES.name}: held-out agreement {100 * agree / total:.0f}% ({agree}/{total})")