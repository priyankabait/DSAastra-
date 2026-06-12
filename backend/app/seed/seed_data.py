"""Seed data for DSASTRA topics and modules."""

MODULES = [
    {
        "slug": "data-structures",
        "title": "Data Structures",
        "description": "Visualize and master fundamental data structures",
        "icon": "data-structures",
        "order": 1,
    },
    {
        "slug": "algorithms",
        "title": "Algorithms",
        "description": "Learn sorting, searching, and graph algorithms visually",
        "icon": "algorithms",
        "order": 2,
    },
]

BINARY_SEARCH_STEPS = [
    {"step_number": 1, "title": "Introduction", "description": "Binary search finds an element in a sorted array by repeatedly dividing the search interval in half.", "learning_notes": ["Requires sorted array", "Divide and conquer approach"], "state": {"array": [2, 5, 8, 12, 16, 19, 23, 38, 56, 72], "target": 16, "low": 0, "high": 9, "mid": None}, "metrics": {"comparisons": 0, "time": "O(log n)"}},
    {"step_number": 2, "title": "Initialize Low and High", "description": "Set low pointer to index 0 and high pointer to the last index of the array.", "learning_notes": ["low = 0", "high = n - 1"], "state": {"array": [2, 5, 8, 12, 16, 19, 23, 38, 56, 72], "target": 16, "low": 0, "high": 9, "mid": None, "highlight": ["low", "high"]}, "metrics": {"low": 0, "high": 9, "comparisons": 0}},
    {"step_number": 3, "title": "Find Mid", "description": "Calculate mid = (low + high) // 2 and examine the element at mid.", "learning_notes": ["Mid divides array in half", "Integer division prevents overflow issues"], "state": {"array": [2, 5, 8, 12, 16, 19, 23, 38, 56, 72], "target": 16, "low": 0, "high": 9, "mid": 4, "highlight": ["mid"]}, "metrics": {"mid": 4, "mid_value": 16, "comparisons": 1}},
    {"step_number": 4, "title": "Comparison", "description": "Compare array[mid] with target. If equal, we found it!", "learning_notes": ["Three outcomes: equal, less, greater"], "state": {"array": [2, 5, 8, 12, 16, 19, 23, 38, 56, 72], "target": 16, "low": 0, "high": 9, "mid": 4, "found": True}, "metrics": {"comparisons": 1, "result": "Found at index 4"}},
    {"step_number": 5, "title": "Search Left", "description": "If target < array[mid], search the left half by setting high = mid - 1.", "learning_notes": ["Eliminates right half"], "state": {"array": [2, 5, 8, 12, 16, 19, 23, 38, 56, 72], "target": 8, "low": 0, "high": 3, "mid": 1}, "metrics": {"direction": "left", "comparisons": 2}},
    {"step_number": 6, "title": "Search Right", "description": "If target > array[mid], search the right half by setting low = mid + 1.", "learning_notes": ["Eliminates left half"], "state": {"array": [2, 5, 8, 12, 16, 19, 23, 38, 56, 72], "target": 38, "low": 5, "high": 9, "mid": 7}, "metrics": {"direction": "right", "comparisons": 2}},
    {"step_number": 7, "title": "Continue Process", "description": "Repeat until low > high (not found) or element is found.", "learning_notes": ["Loop invariant: target in [low, high] if exists"], "state": {"array": [2, 5, 8, 12, 16, 19, 23, 38, 56, 72], "target": 23, "low": 5, "high": 7, "mid": 6}, "metrics": {"iterations": 3, "comparisons": 3}},
    {"step_number": 8, "title": "Find Result", "description": "Return index if found, or -1 if low exceeds high.", "learning_notes": ["Success: return mid", "Failure: return -1"], "state": {"array": [2, 5, 8, 12, 16, 19, 23, 38, 56, 72], "target": 23, "low": 6, "high": 7, "mid": 6, "found": True}, "metrics": {"result": "Found at index 6"}},
    {"step_number": 9, "title": "Complexity", "description": "Time: O(log n) — halving each iteration. Space: O(1) iterative, O(log n) recursive.", "learning_notes": ["Log base 2 of n iterations", "Very efficient for large datasets"], "state": {}, "metrics": {"time": "O(log n)", "space": "O(1)"}},
    {"step_number": 10, "title": "Applications & Summary", "description": "Used in databases, dictionaries, version control, and any sorted collection lookup.", "learning_notes": ["Foundation for BST operations", "Key interview algorithm"], "state": {}, "metrics": {"applications": 5}},
]

ARRAYS_STEPS = [
    {"step_number": i, "title": t, "description": d, "learning_notes": [], "state": {"array": [10, 25, 8, 42, 17, 33]}, "metrics": {}}
    for i, t, d in [
        (1, "Introduction", "An array stores elements in contiguous memory with O(1) index access."),
        (2, "Memory Layout", "Each element occupies fixed-size slots at consecutive addresses."),
        (3, "Index Access", "Access any element directly using its index in O(1) time."),
        (4, "Insertion", "Inserting at the end is O(1); at beginning is O(n) due to shifting."),
        (5, "Deletion", "Removing requires shifting elements to fill the gap."),
        (6, "Traversal", "Visit each element sequentially from index 0 to n-1."),
        (7, "Search", "Linear search checks each element — O(n) worst case."),
        (8, "Dynamic Arrays", "Resizable arrays double capacity when full — amortized O(1) append."),
        (9, "Complexity", "Access O(1), Search O(n), Insert/Delete O(n) worst case."),
        (10, "Applications", "Used in lists, matrices, buffers, and as building blocks for other structures."),
    ]
]

TOPICS = [
    {
        "slug": "arrays",
        "module_slug": "data-structures",
        "category": "linear",
        "title": "Arrays",
        "description": "Contiguous memory storage with O(1) random access",
        "difficulty": "beginner",
        "order": 1,
        "prerequisites": [],
        "galaxy": {"planet_name": "Arrays Planet", "position": {"x": -4, "y": 1, "z": -5}, "color": "#7C3AED", "size": 1.2},
        "explanation": {
            "what_is_it": "An array is a collection of elements stored in contiguous memory locations, accessible by index.",
            "why_it_exists": "Arrays provide the fastest random access pattern in computing — essential for performance-critical applications.",
            "real_world_analogy": "Like a row of numbered lockers — you know exactly where locker #5 is without checking lockers 1-4.",
            "how_it_works": "Elements are stored sequentially in memory. Index i maps to base_address + i × element_size.",
            "time_complexity": "Access: O(1) | Search: O(n) | Insert/Delete: O(n)",
            "space_complexity": "O(n) where n is the number of elements",
            "advantages": ["O(1) random access", "Cache-friendly memory layout", "Simple and widely supported"],
            "disadvantages": ["Fixed size (static arrays)", "Costly insertions/deletions in middle", "Wasted space if underutilized"],
            "applications": ["Image processing", "Matrix operations", "Lookup tables", "Dynamic programming tables"],
            "interview_notes": ["Know dynamic array amortized analysis", "Two-pointer technique on arrays", "Prefix sums and sliding window"],
        },
        "visualization": {"type": "array", "total_steps": 10, "steps": ARRAYS_STEPS},
        "experiment": {"allowed_operations": ["insert", "delete", "update", "search"], "initial_state": {"array": [10, 25, 8, 42, 17]}},
        "xp_reward": 100,
    },
    {
        "slug": "binary-search",
        "module_slug": "algorithms",
        "category": "searching",
        "title": "Binary Search",
        "description": "Efficient O(log n) search in sorted arrays",
        "difficulty": "beginner",
        "order": 1,
        "prerequisites": ["arrays"],
        "galaxy": {"planet_name": "Search Nebula", "position": {"x": 2, "y": 0, "z": -6}, "color": "#EC4899", "size": 1.0},
        "explanation": {
            "what_is_it": "Binary search is an efficient algorithm for finding an element in a sorted array by repeatedly halving the search space.",
            "why_it_exists": "Linear search is O(n). Binary search reduces this to O(log n) — critical for large datasets.",
            "real_world_analogy": "Finding a word in a dictionary — you don't start at 'A', you open to the middle and decide which half to search.",
            "how_it_works": "Maintain low and high pointers. Compute mid, compare with target, eliminate half the array each step.",
            "time_complexity": "O(log n)",
            "space_complexity": "O(1) iterative | O(log n) recursive",
            "advantages": ["Extremely fast for large sorted data", "Simple to implement", "Foundation for many advanced algorithms"],
            "disadvantages": ["Requires sorted data", "Not suitable for linked lists", "Slower than hash lookup for unsorted repeated queries"],
            "applications": ["Database indexing", "Library search systems", "Version control bisect", "Square root computation"],
            "interview_notes": ["Watch for integer overflow in mid calculation", "Know lower_bound/upper_bound variants", "Can solve on answer space (binary search on answer)"],
        },
        "visualization": {"type": "binary-search", "total_steps": 10, "steps": BINARY_SEARCH_STEPS},
        "experiment": {"allowed_operations": ["set_target", "step", "reset"], "initial_state": {"array": [2, 5, 8, 12, 16, 19, 23, 38, 56, 72], "target": 16}},
        "xp_reward": 150,
    },
    {
        "slug": "bubble-sort",
        "module_slug": "algorithms",
        "category": "sorting",
        "title": "Bubble Sort",
        "description": "Simple comparison-based sorting algorithm",
        "difficulty": "beginner",
        "order": 2,
        "prerequisites": ["arrays"],
        "galaxy": {"planet_name": "Sort Station", "position": {"x": 5, "y": -1, "z": -4}, "color": "#A78BFA", "size": 0.9},
        "explanation": {
            "what_is_it": "Bubble sort repeatedly steps through the list, compares adjacent elements, and swaps them if wrong order.",
            "why_it_exists": "One of the simplest sorting algorithms to understand — ideal for learning sorting fundamentals.",
            "real_world_analogy": "Like bubbles rising in water — larger elements 'bubble up' to their correct position.",
            "how_it_works": "Multiple passes through array. Each pass moves the largest unsorted element to its final position.",
            "time_complexity": "O(n²) average and worst | O(n) best (already sorted)",
            "space_complexity": "O(1) — in-place sorting",
            "advantages": ["Simple to understand and implement", "In-place, no extra memory", "Stable sort"],
            "disadvantages": ["Very slow for large datasets", "O(n²) makes it impractical in production"],
            "applications": ["Educational purposes", "Small datasets", "Nearly sorted data with optimization"],
            "interview_notes": ["Know optimized version with early exit", "Compare with insertion sort for small n", "Never use in production — know better alternatives"],
        },
        "visualization": {
            "type": "sorting",
            "total_steps": 10,
            "steps": [
                {
                    "step_number": i,
                    "title": title,
                    "description": f"Step {i} of bubble sort visualization.",
                    "learning_notes": [],
                    "state": {"array": [64, 34, 25, 12, 22, 11, 90], "comparing": [], "swapped": False},
                    "metrics": {"comparisons": 0, "swaps": 0},
                }
                for i, title in enumerate([
                    "Introduction", "First Pass Start", "Compare Adjacent", "Swap Elements",
                    "Largest Bubbled Up", "Second Pass", "Continue Comparisons", "Array Nearly Sorted",
                    "Final Pass", "Sorted & Summary",
                ], 1)
            ],
        },
        "experiment": {"allowed_operations": ["swap", "compare", "reset", "run"], "initial_state": {"array": [64, 34, 25, 12, 22, 11, 90]}},
        "xp_reward": 120,
    },
    {
        "slug": "strings",
        "module_slug": "data-structures",
        "category": "linear",
        "title": "Strings",
        "description": "Character sequences and text algorithms",
        "difficulty": "beginner",
        "order": 2,
        "prerequisites": ["arrays"],
        "galaxy": {"planet_name": "String Sector", "position": {"x": -2, "y": 2, "z": -7}, "color": "#C084FC", "size": 1.0},
        "explanation": {
            "what_is_it": "A string is an ordered sequence of characters.",
            "why_it_exists": "Text processing powers search, validation, and parsing.",
            "real_world_analogy": "A beaded necklace — each bead is a character in order.",
            "how_it_works": "Chars are stored sequentially; algorithms use pointers, windows, and hash maps.",
            "time_complexity": "Access O(1) | naive search O(n·m)",
            "space_complexity": "O(n)",
            "advantages": ["Natural for text", "Rich patterns"],
            "disadvantages": ["Immutability cost", "Unicode edge cases"],
            "applications": ["Search", "Compilers", "DNA analysis"],
            "interview_notes": ["Two pointers", "Sliding window", "Anagram maps"],
        },
        "visualization": {"type": "array", "total_steps": 10, "steps": ARRAYS_STEPS},
        "experiment": {"allowed_operations": ["insert", "delete", "search"], "initial_state": {"array": ["D", "S", "A"]}},
        "xp_reward": 110,
    },
    {
        "slug": "linked-lists",
        "module_slug": "data-structures",
        "category": "linear",
        "title": "Linked Lists",
        "description": "Nodes connected by pointers",
        "difficulty": "beginner",
        "order": 3,
        "prerequisites": ["arrays"],
        "galaxy": {"planet_name": "Chain World", "position": {"x": -6, "y": 0, "z": -5}, "color": "#EC4899", "size": 1.1},
        "explanation": {
            "what_is_it": "Elements stored in nodes that point to the next node.",
            "why_it_exists": "Dynamic size with O(1) insert/delete at a known node.",
            "real_world_analogy": "A scavenger hunt — each clue points to the next.",
            "how_it_works": "Traverse from head; rewire pointers to insert or delete.",
            "time_complexity": "Access O(n) | insert/delete O(1) at node",
            "space_complexity": "O(n)",
            "advantages": ["Dynamic size", "Efficient splices"],
            "disadvantages": ["No random access", "Pointer overhead"],
            "applications": ["LRU cache", "Playlists"],
            "interview_notes": ["Fast/slow pointers", "Reverse list", "Merge sorted"],
        },
        "visualization": {"type": "array", "total_steps": 10, "steps": ARRAYS_STEPS},
        "experiment": {"allowed_operations": ["insert", "delete"], "initial_state": {"array": [10, 20, 30]}},
        "xp_reward": 130,
    },
    {
        "slug": "stack",
        "module_slug": "data-structures",
        "category": "linear",
        "title": "Stack",
        "description": "LIFO structure for parsing and DFS",
        "difficulty": "beginner",
        "order": 4,
        "prerequisites": ["arrays"],
        "galaxy": {"planet_name": "Stack Peak", "position": {"x": 0, "y": 3, "z": -8}, "color": "#7C3AED", "size": 0.95},
        "explanation": {
            "what_is_it": "Push and pop only from the top — Last In, First Out.",
            "why_it_exists": "Models recursion, undo, and bracket matching.",
            "real_world_analogy": "A stack of plates — only the top plate moves.",
            "how_it_works": "Array or linked implementation; all core ops are O(1).",
            "time_complexity": "Push/pop O(1)",
            "space_complexity": "O(n)",
            "advantages": ["Simple", "Fast ops"],
            "disadvantages": ["No random access"],
            "applications": ["DFS", "Parsing", "Undo"],
            "interview_notes": ["Valid parentheses", "Monotonic stack"],
        },
        "visualization": {"type": "array", "total_steps": 10, "steps": ARRAYS_STEPS},
        "experiment": {"allowed_operations": ["insert", "delete"], "initial_state": {"array": [5, 10, 15]}},
        "xp_reward": 120,
    },
]

QUIZZES = [
    {
        "topic_slug": "binary-search",
        "difficulty": "easy",
        "questions": [
            {"id": "bs-e1", "type": "mcq", "question": "What is the time complexity of binary search?", "options": ["O(n)", "O(log n)", "O(n log n)", "O(1)"], "correct_answer": "O(log n)", "explanation": "Binary search halves the search space each iteration.", "xp_value": 15},
            {"id": "bs-e2", "type": "mcq", "question": "Binary search requires the array to be:", "options": ["Unsorted", "Sorted", "Empty", "Linked"], "correct_answer": "Sorted", "explanation": "The algorithm relies on ordering to eliminate half the search space.", "xp_value": 15},
            {"id": "bs-e3", "type": "fill_blank", "question": "The formula for mid index is mid = (low + high) // ___", "options": None, "correct_answer": "2", "explanation": "Integer division by 2 finds the middle index.", "xp_value": 15},
        ],
    },
    {
        "topic_slug": "arrays",
        "difficulty": "easy",
        "questions": [
            {"id": "ar-e1", "type": "mcq", "question": "Array index access time complexity is:", "options": ["O(n)", "O(log n)", "O(1)", "O(n²)"], "correct_answer": "O(1)", "explanation": "Direct memory address calculation enables constant-time access.", "xp_value": 15},
        ],
    },
]


async def seed_database(db):
    await db.modules.delete_many({})
    await db.topics.delete_many({})
    await db.quizzes.delete_many({})
    if MODULES:
        await db.modules.insert_many(MODULES)
    if TOPICS:
        await db.topics.insert_many(TOPICS)
    if QUIZZES:
        await db.quizzes.insert_many(QUIZZES)
