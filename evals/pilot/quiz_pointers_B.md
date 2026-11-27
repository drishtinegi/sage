# Pointers in C — Version B (Post-Quiz)

Answer each question briefly in your own words.

1. **Address vs. value:** If `int a = 42;`, how is `42` different from the address where `a` is stored?
2. **Address-of & dereference:** Given `int count = 5; int *ptr = &count;`, what does `ptr` hold, and what does `*ptr` evaluate to?
3. **Indirection / aliasing:** If two pointers `p1` and `p2` both point to `int score = 80;`, what happens if `*p1 = 90;` runs, and what is `*p2` afterward?
4. **Null / uninitialized pointers:** What risk arises if you declare `int *ptr;` (without initializing it) or set `int *ptr = NULL;` and immediately dereference `*ptr`?
5. **Pass by pointer:** Why does passing `int x` by value to `swap` not change the caller's variable, whereas passing `int *x` can?

---

## Answer Key (Max 5 points)

* **Q1 (1 pt):** Clarifies that `42` is the data stored in memory, while the address identifies where that slot is located in memory.
  * *0.5 pt:* Touches on memory or data without clearly separating location from stored value.
  * *0 pt:* Incorrect or blank.
* **Q2 (1 pt):** States that `ptr` holds the memory address of `count`, and `*ptr` evaluates to `5` (the value stored at that address).
  * *0.5 pt:* Answers only `ptr` or only `*ptr` accurately.
  * *0 pt:* Incorrect or blank.
* **Q3 (1 pt):** Explains that `*p1 = 90` updates `score` (and thus `*p2` is `90`) because both pointers reference the same memory location.
  * *0.5 pt:* States `*p2` is `90` without explaining that both point to the same address.
  * *0 pt:* Incorrect or blank.
* **Q4 (1 pt):** Explains that an uninitialized pointer holds a garbage address and `NULL` points to nothing/invalid memory, so dereferencing causes undefined behavior or a segmentation fault.
  * *0.5 pt:* Mentions crash/undefined behavior or garbage/`NULL` without connecting to dereferencing risk.
  * *0 pt:* Incorrect or blank.
* **Q5 (1 pt):** Explains that pass-by-value copies `x` into a local copy so changes stay local, while passing a pointer gives the address of the original variable so dereferencing modifies it directly.
  * *0.5 pt:* Explains pass-by-value vs. pointer well on one side but leaves the other vague.
  * *0 pt:* Incorrect or blank.