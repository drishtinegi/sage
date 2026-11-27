# Recursion — Version A (Pre-Quiz)

Answer each question briefly in your own words.

1. **Base case:** What is a base case in a recursive function, and what happens if a recursive function does not have one?
2. **Call stack:** What happens in memory each time a function calls itself?
3. **Progress toward base case:** How does a recursive call move closer to stopping?
4. **Recursion vs. loop:** State one key difference between recursion and a loop.
5. **Unwinding:** What happens after the base case is reached?

---

## Answer Key (Max 5 points)

* **Q1 (1 pt):** Identifies that a base case is the stopping condition AND states that without it, calls repeat endlessly / cause infinite recursion or a stack overflow.
  * *0.5 pt:* Gives only the stopping condition or only the consequence (infinite calls / stack overflow).
  * *0 pt:* Incorrect or blank.
* **Q2 (1 pt):** Explains that a new stack frame (activation record) is pushed onto the call stack storing that call's local variables, parameters, and return address.
  * *0.5 pt:* Mentions the call stack or saving state/variables, but lacks clarity on separate frames per call.
  * *0 pt:* Incorrect or blank.
* **Q3 (1 pt):** Explains that arguments/state change on each recursive call so the problem shrinks or moves toward the stopping condition.
  * *0.5 pt:* Vague mention of changing inputs/values without connecting to reaching the base case.
  * *0 pt:* Incorrect or blank.
* **Q4 (1 pt):** Gives a valid distinction (e.g., recursion uses function calls and call stack frames, while loops repeat within one frame; or some problems map more naturally to recursion like trees).
  * *0.5 pt:* Names recursion and loops without a clear, accurate comparison.
  * *0 pt:* Incorrect or blank.
* **Q5 (1 pt):** Explains that functions return values/control back up the call stack step by step, combining results to form the final answer.
  * *0.5 pt:* Mentions returning from the base case without explaining how results combine on the way back.
  * *0 pt:* Incorrect or blank.