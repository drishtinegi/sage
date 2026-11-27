# Pointers in C — Version A (Pre-Quiz)

Answer each question briefly in your own words.

1. **Address vs. value:** What is the difference between a variable's value and its memory address?
2. **Address-of & dereference:** In C, what do `&x` and `*p` do when `int x = 10; int *p = &x;`?
3. **Indirection / aliasing:** If you update `*p = 25;`, what happens to `x`, and why?
4. **Null / uninitialized pointers:** Why is dereferencing an uninitialized or `NULL` pointer dangerous in C?
5. **Pass by pointer:** How does passing a pointer to a function allow the function to modify a caller's variable?

---

## Answer Key (Max 5 points)

* **Q1 (1 pt):** Distinguishes the stored data value from the memory location (address) where that data lives.
  * *0.5 pt:* Mentions memory location or value, but blurs the distinction between them.
  * *0 pt:* Incorrect or blank.
* **Q2 (1 pt):** Explains that `&x` gives the memory address of `x`, and `*p` dereferences `p` to access/modify the value at that address (`10`).
  * *0.5 pt:* Correctly explains one operator (`&` or `*`) or gives an incomplete explanation of the other.
  * *0 pt:* Incorrect or blank.
* **Q3 (1 pt):** States that `x` becomes `25` because `p` points to `x`'s memory address, so writing through `*p` modifies `x` directly.
  * *0.5 pt:* States `x` becomes `25` without explaining the shared address/aliasing.
  * *0 pt:* Incorrect or blank.
* **Q4 (1 pt):** Explains that it accesses invalid/unmapped memory, leading to undefined behavior or a segmentation fault / crash.
  * *0.5 pt:* Mentions a crash or error without explaining invalid memory access / undefined behavior.
  * *0 pt:* Incorrect or blank.
* **Q5 (1 pt):** Explains that passing `&var` copies the address into the function parameter, letting the function dereference it to change the original variable in the caller's scope.
  * *0.5 pt:* Mentions passing an address or modifying the variable without explaining how dereferencing affects the caller's variable.
  * *0 pt:* Incorrect or blank.