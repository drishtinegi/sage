## deadlocks_friend_1.txt  (Deadlocks in Operating Systems)

> A deadlock in operating systems happens when a set of processes are blocked because each process holds a resource and waits for another resource held by some other process. For a deadlock to occur, four conditions must hold simultaneously: mutual exclusion, hold and wait, no preemption, and circular wait. Mutual exclusion means at least one resource is non-shareable. Hold and wait means a process holds one resource while waiting for another. No preemption means resources cannot be forcibly taken away. Circular wait means process A waits for process B, which waits for process A. You can prevent deadlocks by breaking any one of these conditions, or handle them using avoidance algorithms like Banker's Algorithm or recovery strategies like process termination.

1. (w3) Defines a deadlock as a state where a set of processes are permanently blocked waiting for resources held by each other.
2. (w2) Distinguishes deadlock from starvation by stating that starved processes are eligible to run.
3. (w3) Identifies mutual exclusion as a necessary condition for deadlock.
4. (w3) Identifies the hold-and-wait condition as a necessary condition for deadlock.
5. (w3) Identifies non-preemption as a necessary condition for deadlock.
6. (w3) Identifies circular wait as a necessary condition for deadlock.
7. (w2) States that a cycle in a resource allocation graph guarantees deadlock only for single-instance resources.
8. (w2) States that deadlock avoidance requires processes to declare maximum resource demands in advance.

---

## vmemory_friend_2.txt  (Virtual Memory Concepts and Architecture)

> Virtual memory is a technique that lets the system execute processes that don't fit entirely into physical RAM. It maps virtual addresses used by the application into physical addresses in RAM using page tables. When a program accesses memory not currently loaded in physical RAM, a page fault occurs and the OS pulls that page from the hard drive or SSD. It keeps main memory efficient, but if you run out of RAM completely, performance drops because of constant swapping.

1. (w3) Explains that virtual memory provides an abstraction of a separate address space for each process.
2. (w3) States that virtual memory uses secondary storage to simulate extra memory capacity.
3. (w3) States that virtual memory isolates process memory spaces from one another.
4. (w3) States that the memory management unit performs virtual address translation.
5. (w2) Defines a page as a fixed-size block of virtual memory.
6. (w2) Defines a frame as a fixed-size block of physical memory.
7. (w2) Explains that page tables store mappings from virtual pages to physical frames.
8. (w3) Defines a page fault as a routine interrupt triggered by a missing page.
9. (w2) Explains that missing pages must be fetched into RAM before CPU execution.
10. (w1) States that the translation lookaside buffer caches address translations to speed up lookups.

---

## bst_friend_3.txt  (Binary Search Trees)

> Okay so binary search trees are trees where every node has two kids left and right. The left kid is smaller than the parent node and the right kid is bigger. If you want to find something you start at the root and compare if it's smaller go left if bigger go right so search is super fast like O(log n) usually unless the tree gets super tall and unbalanced like a list then search becomes O(n) which sucks.

1. (w3) Defines a binary search tree as a node-based binary tree data structure.
2. (w3) Clarifies that the ordering property must hold for all descendants within a subtree rather than just immediate children.
3. (w2) Explains that an in-order traversal visits nodes in ascending sorted order.
4. (w2) States that search operations have an average time complexity of O(log n).
5. (w2) States that search operations degrade to a worst-case time complexity of O(n) in unbalanced trees.
6. (w2) Explains that deleting a node with two children uses its in-order successor as a replacement.
7. (w1) Explains that duplicate values can be managed by adding a counter attribute to each node.

---

## rest_friend_4.txt  (REST APIs Explanation Rubric)

> Think of a REST API like a waiter at a restaurant. You sit at your client application, look at the menu of available HTTP endpoints, and place an order. The waiter takes your request to the backend server kitchen and brings back data, usually formatted as JSON. REST uses standard HTTP verbs: GET to retrieve data, POST to create new entries, PUT or PATCH to update, and DELETE to remove. It is stateless, meaning each request contains all the information needed to fulfill it, so the server doesn't remember previous requests.

1. (w3) Clarifies that REST is an architectural style rather than a specific protocol.
2. (w3) Explains that resources are identified using unique URIs.
3. (w2) States that data payloads can use multiple formats such as XML or plain text.
4. (w3) Explains that statelessness requires every request to contain all necessary processing context.
5. (w2) Clarifies that servers do not store client session state between requests.
6. (w3) States that HTTP verbs define standard actions on resources.
7. (w2) Explains that POST operations are non-idempotent because repeated identical requests alter state repeatedly.
8. (w1) States that responses should explicitly indicate whether data is cacheable.

---

## gc_friend_5.txt  (Garbage Collection in Computer Science)

> Garbage collection is an automatic memory management feature in runtime environments like Java or Go. It scans heap memory to identify objects that are no longer reachable by the program and reclaims their memory space so you don't get memory leaks. One key detail is that garbage collectors run exclusively on the CPU cache and never touch physical RAM when cleaning objects. Mark-and-sweep is a common algorithm where it first marks reachable objects and sweeps unreferenced ones away.

1. (w3) States that garbage collection automatically reclaims heap memory occupied by unreachable objects.
2. (w3) Identifies heap memory as the specific region managed by garbage collection.
3. (w3) Defines object reachability using reference paths from root sets.
4. (w2) Clarifies that garbage collection does not prevent memory leaks caused by lingering references to unused objects.
5. (w2) Explains that garbage collection execution timing is non-deterministic.
6. (w2) Describes the marking phase of mark-and-sweep garbage collection algorithms.
7. (w2) Explains the weak generational hypothesis used in generational collectors.
8. (w1) Identifies stop-the-world pauses as a performance overhead of garbage collection.

---

## indexing_friend_6.txt  (Database Indexing)

> Database indexing is like an index at the back of a textbook. Instead of scanning every single row in a table to find a specific entry, the database looks up the indexed column in a B-Tree structure to jump straight to the data location. It makes SELECT queries drastically faster, but it slightly slows down INSERT and UPDATE statements because the index must be recalculated every time data changes.

1. (w3) Defines a database index as a data structure optimizing search speed.
2. (w3) Explains that index entries store pointers to table rows instead of duplicating full data records.
3. (w3) Identifies B-plus trees as the primary underlying data structure for relational database indexes.
4. (w3) Explains that write operations experience performance overhead due to required index updates.
5. (w2) States that a clustered index determines the physical order of data rows on disk.
6. (w2) States that a database table can possess only one clustered index.
7. (w1) Explains that database developers must manually define indexes for specific query patterns.

---

## git_friend_7.txt  (Git Version Control)

> Git is a distributed version control system that tracks changes in source code over time. Unlike centralized systems, every developer has a full copy of the repository history locally. Changes are tracked in snapshots committed to the local repository history. Branching allows developers to isolate feature development without affecting the main codebase. Once features are completed, branches are merged back into the main branch. If two changes overlap on the same line of code, Git flags a merge conflict that must be manually resolved before finalizing the merge.

1. (w3) Explains that Git is a distributed system where each client maintains a complete local history.
2. (w2) Explains that Git is a version control tool distinct from hosting platforms such as GitHub.
3. (w3) Explains that the staging area holds changes explicitly selected for the next commit.
4. (w2) Explains that Git models project history using complete snapshots instead of line-by-line diffs.
5. (w2) Explains that each commit is identified by a unique cryptographic hash.
6. (w3) Explains that a branch functions as a lightweight movable pointer to a specific commit.
7. (w3) Explains that committing saves changes locally without transmitting them to a remote server.
8. (w2) Explains that merge conflicts arise when different branches modify the same lines of a file.

---

## async_friend_8.txt  (Asynchronous Programming Fundamentals)

> Asynchronous programming lets a system execute tasks without blocking the execution thread while waiting for long I/O operations like database queries or network requests. In synchronous code, the CPU sits idle doing nothing until a file write finishes. With async execution using promises or event loops, the thread delegates the task to the OS kernel and immediately moves on to serve other requests, boosting throughput significantly.

1. (w3) Defines asynchronous programming as initiating a task without blocking main execution.
2. (w3) Explains that concurrency can occur on a single CPU core using non-blocking operations.
3. (w3) Identifies input-output tasks as the main target for asynchronous execution.
4. (w2) States that an event loop processes callbacks sequentially from a queue.
5. (w2) Clarifies that async syntax returns unresolved promise objects.
6. (w1) Notes that task scheduling overhead can reduce speed for short calculations.

---

## deadlocks_friend_9.txt  (Deadlocks in Operating Systems)

> eadlocks happen when different parts of a program get stuck waiting on each other. If one task needs something that another task is currently holding, and that second task is also waiting on the first one, nothing moves. It makes the system freeze up completely and usually you have to restart the process or stop one of the tasks to fix it.

1. (w3) Defines a deadlock as a state where a set of processes are permanently blocked waiting for resources held by each other.
2. (w2) Distinguishes deadlock from starvation by stating that starved processes are eligible to run.
3. (w3) Identifies mutual exclusion as a necessary condition for deadlock.
4. (w3) Identifies the hold-and-wait condition as a necessary condition for deadlock.
5. (w3) Identifies non-preemption as a necessary condition for deadlock.
6. (w3) Identifies circular wait as a necessary condition for deadlock.
7. (w2) States that a cycle in a resource allocation graph guarantees deadlock only for single-instance resources.
8. (w2) States that deadlock avoidance requires processes to declare maximum resource demands in advance.

---

## vmemory_friend_10.txt  (Virtual Memory Concepts and Architecture)

> Virtual memory provides an abstraction layer so processes think they have contiguous physical memory. Pages of virtual memory are loaded into physical RAM frames on demand. It uses page tables to translate addresses. Virtual memory is strictly a software construct and requires zero hardware support from the CPU. However, modern CPUs include a specialized hardware memory management unit called the MMU specifically to perform virtual address translation.

1. (w3) Explains that virtual memory provides an abstraction of a separate address space for each process.
2. (w3) States that virtual memory uses secondary storage to simulate extra memory capacity.
3. (w3) States that virtual memory isolates process memory spaces from one another.
4. (w3) States that the memory management unit performs virtual address translation.
5. (w2) Defines a page as a fixed-size block of virtual memory.
6. (w2) Defines a frame as a fixed-size block of physical memory.
7. (w2) Explains that page tables store mappings from virtual pages to physical frames.
8. (w3) Defines a page fault as a routine interrupt triggered by a missing page.
9. (w2) Explains that missing pages must be fetched into RAM before CPU execution.
10. (w1) States that the translation lookaside buffer caches address translations to speed up lookups.

---

## bst_friend_11.txt  (Binary Search Trees)

> So a binary search tree is just a binary tree that keeps order. The root has two branches. Everything lower goes to the left and everything higher goes to the right side. You search by checking if your target is smaller or bigger than current node and going down that path. If you do an in-order traversal you get all elements in sorted order which is pretty cool.

1. (w3) Defines a binary search tree as a node-based binary tree data structure.
2. (w3) Clarifies that the ordering property must hold for all descendants within a subtree rather than just immediate children.
3. (w2) Explains that an in-order traversal visits nodes in ascending sorted order.
4. (w2) States that search operations have an average time complexity of O(log n).
5. (w2) States that search operations degrade to a worst-case time complexity of O(n) in unbalanced trees.
6. (w2) Explains that deleting a node with two children uses its in-order successor as a replacement.
7. (w1) Explains that duplicate values can be managed by adding a counter attribute to each node.

---

## rest_friend_12.txt  (REST APIs Explanation Rubric)

> REST APIs use standard web protocols to transfer data between client and server. Client sends an HTTP request like GET or POST with headers and maybe a JSON body, server returns a response code like 200 OK or 404 Not Found along with data. It keeps backend logic separated from frontend UI.

1. (w3) Clarifies that REST is an architectural style rather than a specific protocol.
2. (w3) Explains that resources are identified using unique URIs.
3. (w2) States that data payloads can use multiple formats such as XML or plain text.
4. (w3) Explains that statelessness requires every request to contain all necessary processing context.
5. (w2) Clarifies that servers do not store client session state between requests.
6. (w3) States that HTTP verbs define standard actions on resources.
7. (w2) Explains that POST operations are non-idempotent because repeated identical requests alter state repeatedly.
8. (w1) States that responses should explicitly indicate whether data is cacheable.

---

## gc_me_1.txt  (Garbage Collection in Computer Science)

> arbage collection automatically reclaims heap memory allocated to objects that are no longer accessible from root references like stack frame variables or static references. Popular algorithms include mark-and-sweep, copying collectors, and generational garbage collection. Generational collection assumes most objects die young, so it divides the heap into young and old generations to optimize collection frequency and minimize pause times.

1. (w3) States that garbage collection automatically reclaims heap memory occupied by unreachable objects.
2. (w3) Identifies heap memory as the specific region managed by garbage collection.
3. (w3) Defines object reachability using reference paths from root sets.
4. (w2) Clarifies that garbage collection does not prevent memory leaks caused by lingering references to unused objects.
5. (w2) Explains that garbage collection execution timing is non-deterministic.
6. (w2) Describes the marking phase of mark-and-sweep garbage collection algorithms.
7. (w2) Explains the weak generational hypothesis used in generational collectors.
8. (w1) Identifies stop-the-world pauses as a performance overhead of garbage collection.

---

## indexing_me_1.txt  (Database Indexing)

> Indexing is a database feature that makes queries go faster. You add an index on a column you search often so the database doesn't have to look through everything. It takes up extra space on disk though.

1. (w3) Defines a database index as a data structure optimizing search speed.
2. (w3) Explains that index entries store pointers to table rows instead of duplicating full data records.
3. (w3) Identifies B-plus trees as the primary underlying data structure for relational database indexes.
4. (w3) Explains that write operations experience performance overhead due to required index updates.
5. (w2) States that a clustered index determines the physical order of data rows on disk.
6. (w2) States that a database table can possess only one clustered index.
7. (w1) Explains that database developers must manually define indexes for specific query patterns.

---

## git_me_1.txt  (Git Version Control)

> Git tracks changes using commit snapshots linked together in a Directed Acyclic Graph. When you commit, Git records a delta of only the lines changed in each file rather than storing full file blobs. Branches are lightweight pointers to specific commits, and HEAD points to the currently checked-out branch.

1. (w3) Explains that Git is a distributed system where each client maintains a complete local history.
2. (w2) Explains that Git is a version control tool distinct from hosting platforms such as GitHub.
3. (w3) Explains that the staging area holds changes explicitly selected for the next commit.
4. (w2) Explains that Git models project history using complete snapshots instead of line-by-line diffs.
5. (w2) Explains that each commit is identified by a unique cryptographic hash.
6. (w3) Explains that a branch functions as a lightweight movable pointer to a specific commit.
7. (w3) Explains that committing saves changes locally without transmitting them to a remote server.
8. (w2) Explains that merge conflicts arise when different branches modify the same lines of a file.

---

## async_me_1.txt  (Asynchronous Programming Fundamentals)

> Asynchronous execution handles non-blocking I/O operations using an event loop or worker threads. Tasks are pushed to an event queue and executed when the main call stack is empty, allowing single-threaded environments like Node.js to handle thousands of concurrent connections.

1. (w3) Defines asynchronous programming as initiating a task without blocking main execution.
2. (w3) Explains that concurrency can occur on a single CPU core using non-blocking operations.
3. (w3) Identifies input-output tasks as the main target for asynchronous execution.
4. (w2) States that an event loop processes callbacks sequentially from a queue.
5. (w2) Clarifies that async syntax returns unresolved promise objects.
6. (w1) Notes that task scheduling overhead can reduce speed for short calculations.

---

## deadlocks_me_2.txt  (Deadlocks in Operating Systems)

> Deadlocks require four conditions: mutual exclusion, hold and wait, no preemption, and circular wait. If circular wait is broken by ordering resource acquisition, a deadlock cannot occur under any circumstances. However, even when circular wait is eliminated, processes can still enter a circular deadlock if hold and wait remains active.

1. (w3) Defines a deadlock as a state where a set of processes are permanently blocked waiting for resources held by each other.
2. (w2) Distinguishes deadlock from starvation by stating that starved processes are eligible to run.
3. (w3) Identifies mutual exclusion as a necessary condition for deadlock.
4. (w3) Identifies the hold-and-wait condition as a necessary condition for deadlock.
5. (w3) Identifies non-preemption as a necessary condition for deadlock.
6. (w3) Identifies circular wait as a necessary condition for deadlock.
7. (w2) States that a cycle in a resource allocation graph guarantees deadlock only for single-instance resources.
8. (w2) States that deadlock avoidance requires processes to declare maximum resource demands in advance.

---

## vmemory_me_2.txt  (Virtual Memory Concepts and Architecture)

> Virtual memory uses paging to split memory into fixed-size chunks called pages, which map to physical memory frames. Page tables store these mappings, and the MMU translates virtual addresses to physical ones on every memory access.

1. (w3) Explains that virtual memory provides an abstraction of a separate address space for each process.
2. (w3) States that virtual memory uses secondary storage to simulate extra memory capacity.
3. (w3) States that virtual memory isolates process memory spaces from one another.
4. (w3) States that the memory management unit performs virtual address translation.
5. (w2) Defines a page as a fixed-size block of virtual memory.
6. (w2) Defines a frame as a fixed-size block of physical memory.
7. (w2) Explains that page tables store mappings from virtual pages to physical frames.
8. (w3) Defines a page fault as a routine interrupt triggered by a missing page.
9. (w2) Explains that missing pages must be fetched into RAM before CPU execution.
10. (w1) States that the translation lookaside buffer caches address translations to speed up lookups.

---

## bst_me_2.txt  (Binary Search Trees)

> BSTs are tree data structures. Left node is smaller, right node is larger. Search insertion and deletion are logarithmic O(log n) time complexity on average, but degnerates to O(n) linear if tree becomes unbalanced like a linked list.

1. (w3) Defines a binary search tree as a node-based binary tree data structure.
2. (w3) Clarifies that the ordering property must hold for all descendants within a subtree rather than just immediate children.
3. (w2) Explains that an in-order traversal visits nodes in ascending sorted order.
4. (w2) States that search operations have an average time complexity of O(log n).
5. (w2) States that search operations degrade to a worst-case time complexity of O(n) in unbalanced trees.
6. (w2) Explains that deleting a node with two children uses its in-order successor as a replacement.
7. (w1) Explains that duplicate values can be managed by adding a counter attribute to each node.

---

## rest_me_2.txt  (REST APIs Explanation Rubric)

> REST is an architectural style for stateless web services. A key REST constraint is statelessness, meaning the server stores zero user session context between requests, and every request must contain full authorization credentials. However, REST servers maintain active user session state in memory across requests to avoid re-authenticating the user.

1. (w3) Clarifies that REST is an architectural style rather than a specific protocol.
2. (w3) Explains that resources are identified using unique URIs.
3. (w2) States that data payloads can use multiple formats such as XML or plain text.
4. (w3) Explains that statelessness requires every request to contain all necessary processing context.
5. (w2) Clarifies that servers do not store client session state between requests.
6. (w3) States that HTTP verbs define standard actions on resources.
7. (w2) Explains that POST operations are non-idempotent because repeated identical requests alter state repeatedly.
8. (w1) States that responses should explicitly indicate whether data is cacheable.

---
