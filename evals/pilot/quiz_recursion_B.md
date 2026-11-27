# Recursion — Version B (Post-Quiz)

Answer each question briefly in your own words.

1. **Base case:** A recursive function keeps running until the program crashes. What is likely missing, and what error or behavior occurs?
2. **Call stack:** Suppose `countdown(3)` calls `countdown(2)`. Where is the value `3` kept while `countdown(2)` is executing?
3. **Progress toward base case:** In `fact(n) = n * fact(n - 1)` (with `fact(0) = 1`), what makes the calls eventually stop?
4. **Recursion vs. loop:** When might a loop be preferable to recursion, and why?
5. **Unwinding:** Once the base case returns a value, how is the final result produced as calls finish?

---

## Answer Key (Max 5 points)

* **Q1 (1 pt):** Identifies a missing or unreachable base case AND states that it causes infinite calls / stack overflow / program crash.
  * *0.5 pt:* Identifies only the missing base case or only the crash/overflow behavior.
  * *0 pt:* Incorrect or blank.
* **Q2 (1 pt):** States that `3` is stored in `countdown(3)`'s stack frame on the call stack until `countdown(2)` finishes and returns.
  * *0.5 pt:* Mentions stack memory or waiting for the inner call, but misses the per-call frame context.
  * *0 pt:* Incorrect or blank.
* **Q3 (1 pt):** Explains that `n - 1` decreases `n` by 1 each step until it reaches `0` (the base case).
  * *0.5 pt:* Mentions `n` decreasing or reaching `0` without explaining the step-by-step progression.
  * *0 pt:* Incorrect or blank.
* **Q4 (1 pt):** Gives a sound reason (e.g., avoiding call stack overhead / stack overflow risk, or simpler state for linear iteration).
  * *0.5 pt:* States a preference or general reason without explaining why.
  * *0 pt:* Incorrect or blank.
* **Q5 (1 pt):** Explains that each pending call resumes in reverse (LIFO) order, using the returned value to compute and return its own result up to the initial call.
  * *0.5 pt:* Mentions returning up the chain without explaining result combination/evaluation.
  * *0 pt:* Incorrect or blank.