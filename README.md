# Sage (Explain-Back)

An AI tutor where **the student teaches and the AI plays a curious beginner**.
Students often feel they understand a topic yet cannot explain it. Explain-Back asks
the naive follow-up questions a real beginner would ask, then shows exactly which
parts of the topic the student could not explain, with a plan to fix each one.

Target audience: CSE students (recursion, pointers, process scheduling,
database normalization, and so on).

## How it works

1. The student picks a topic (or pastes notes).
2. A hidden **rubric** (4 to 10 checkable ideas) and a list of common
   misconceptions are generated once per topic and stored.
3. The student explains the topic in chat. After every message:
   - the **evaluator** marks each rubric item as covered, partial, missing or wrong,
     with an exact quote from the student as evidence;
   - the **beginner persona** turns the most important gap into one naive question.
4. The session ends when the student taps Finish, every item is covered, or the turn cap is reached.
5. The student sees a score, each item with their own quotes, and a **revision plan**
   (gaps in priority order, each with a practice prompt). Retrying shows score comparison.

Design rule: **the AI only asks and never corrects during the session.** Corrections
appear only in the final report.

## The four AI roles

| Role | Runs | Model | Job |
|---|---|---|---|
| Brief builder | once per topic | stronger | Builds the rubric, concept map and misconceptions |
| Evaluator | every turn | cheaper, temperature 0 | Grades each rubric item and picks the next gap |
| Beginner persona | every turn | cheaper | Phrases the gap as one question. Never sees the rubric |
| Report writer | once per session | stronger | Summary, misconceptions shown, revision plan |

Safeguards enforced in code, not just in prompts:
- Evaluator quotes must appear verbatim in the student's text, or the output is rejected and retried.
- The score is computed by code from item statuses, never by the model.
- The persona gets only the conversation and a neutral "focus" phrase. A check rejects
  questions that copy answer-key wording, use terms the student never said,
  repeat an earlier question, or contain words stuck together.
- The report writer's plan must cover every gap exactly once with exact quotes.

## Stack

React (Vite) · Python, FastAPI · SQLAlchemy (SQLite in development, PostgreSQL planned) ·
Gemini API for the LLM roles.

## Run it locally

Requirements: Python 3.10+, Node 20+, a Gemini API key.

```powershell
# 1. Configure
copy .env.example .env      # then add your key and model names

# 2. Backend (terminal 1)
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python scripts\seed_topics.py     # loads the frozen rubrics
uvicorn main:app

# 3. Frontend (terminal 2)
cd frontend
npm install
npm run dev                       # open http://localhost:5173
```

`.env` variables: `GEMINI_API_KEY` (or `GOOGLE_API_KEY`), `LLM_MODEL_STRONG`,
`LLM_MODEL_CHEAP`, optional `LLM_MODEL_FALLBACK`, `TURN_CAP` (default 12),
`LLM_THINKING_BUDGET` (optional), `DEV_ENDPOINTS=1` (development only).
Restart the server after changing `.env`.

Docker Compose files exist but are untested since development moved to local processes.

## Repository layout

```
backend/    FastAPI app, models, evaluator, persona, report writer, scripts/
frontend/   React screens: start, chat, report
prompts/    brief.md, evaluator.md, persona.md, report.md
evals/      topics, frozen rubrics, agreement test data, pilot materials
```

## Evaluation

| Check | Target | Result |
|---|---|---|
| Rubric quality (hand-checked) | 80% of items correct | see `evals/rubric_check.md` |
| Scoring agreement with a human grader | 75% per item | **77% exact, 87% lenient** (157 items, 20 explanations) |
| Persona leaks (50 sampled questions) | 0 | 1 real leak in the last full run, plus a few borderline cases |
| Reply latency (median) | under 5 s | **Not met in the latest measurement: 33.7 s median over 13 turns.** Earlier tests showed 2 to 4 s. Slowdowns coincide with Gemini 503 and rate-limit retries |
| Question quality (1 to 5) | 4.0 average | X (pilot, N students) |
| Learning effect | small pilot, not proof | X (practice gain vs control gain) |

### Limits you should know about

- Agreement was graded by **one person** (the author) on 20 explanations
  (12 from friends, 8 by the author). Treat 77% as indicative, not precise.
- The evaluator is reliable on **missing** items (92%), decent on covered (75%),
  and weak on **partial** (22%). The `wrong` category had only 2 examples.
- One round of prompt tuning did not change exact agreement.
- The pilot is small and uses classmates. It is **not proof** of learning gains.
- The free Gemini tier allows only about 20 requests per day per model, so heavy
  testing needs billing or spacing.
- Accounts are per-browser (a private ID), not real logins.

## Not built yet

Voice input/output, persona levels, PDF/Markdown export, reminders, a teacher dashboard.

## Evaluation scripts

`scripts/make_rubric.py`, `evaluate.py`, `chat.py`, `leak_test.py`,
`run_agreement.py`, `compare.py`, `compare_holdout.py`, `latency_report.py`,
`pilot_summary.py`.