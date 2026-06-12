export interface QuizQuestion {
  id: string
  type: 'mcq'
  question: string
  options: string[]
  correct_answer: string
  difficulty: 'easy' | 'medium' | 'hard'
}

type Pack = { easy: Omit<QuizQuestion, 'difficulty'>[]; medium: Omit<QuizQuestion, 'difficulty'>[] }

function mcq(id: string, q: string, opts: string[], ans: string): Omit<QuizQuestion, 'difficulty'> {
  return { id, type: 'mcq', question: q, options: opts, correct_answer: ans }
}

function pack(
  slug: string,
  easy: Array<[string, string[], string]>,
  medium: Array<[string, string[], string]>
): Pack {
  return {
    easy: easy.map(([q, o, a], i) => mcq(`${slug}-e${i}`, q, o, a)),
    medium: medium.map(([q, o, a], i) => mcq(`${slug}-m${i}`, q, o, a)),
  }
}

const PACKS: Record<string, Pack> = {
  arrays: pack(
    'arrays',
    [
      ['Array index access time?', ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], 'O(1)'],
      ['Arrays store elements in?', ['Random memory', 'Contiguous memory', 'Linked nodes', 'Tree levels'], 'Contiguous memory'],
      ['Inserting at array index 0 costs?', ['O(1)', 'O(log n)', 'O(n)', 'O(1) amortized'], 'O(n)'],
      ['Dynamic array append is amortized?', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 'O(1)'],
      ['Which uses index arithmetic?', ['Linked list', 'Array', 'Graph BFS', 'Trie only'], 'Array'],
    ],
    [
      ['Two-pointer technique works on?', ['Graphs only', 'Sorted/unsorted arrays', 'Heaps only', 'Tries only'], 'Sorted/unsorted arrays'],
      ['Prefix sum helps answer range queries in?', ['O(1) after preprocess', 'O(n²)', 'O(log n) only', 'O(n!)'], 'O(1) after preprocess'],
      ['Sliding window is used for?', ['Tree height', 'Subarray with constraint', 'Union find', 'Heapify'], 'Subarray with constraint'],
      ['Cache-friendly means?', ['Slow memory', 'Sequential access is fast', 'No indexes', 'Only strings'], 'Sequential access is fast'],
      ['Middle insertion in array is?', ['O(1)', 'O(log n)', 'O(n)', 'O(1) amortized always'], 'O(n)'],
    ]
  ),
  'binary-search': pack(
    'binary-search',
    [
      ['Binary search needs?', ['Unsorted data', 'Sorted data', 'Graph', 'Stack'], 'Sorted data'],
      ['Time complexity?', ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], 'O(log n)'],
      ['Mid index formula (safe)?', ['(low+high)*2', 'low+(high-low)//2', 'high-low', 'low*high'], 'low+(high-low)//2'],
      ['Each step eliminates?', ['One element', 'Half the space', 'All elements', 'Two elements'], 'Half the space'],
      ['Returns -1 when?', ['Found', 'Not found', 'Empty array', 'Duplicate'], 'Not found'],
    ],
    [
      ['lower_bound finds first index where?', ['arr[i] < x', 'arr[i] >= x', 'arr[i] == x only', 'i is even'], 'arr[i] >= x'],
      ['Binary search on answer works when?', ['Monotonic predicate', 'Unsorted', 'No predicate', 'Only trees'], 'Monotonic predicate'],
      ['Space iterative?', ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], 'O(1)'],
      ['Worst comparisons for n=1024?', ['1024', 'About 10', '512', '1'], 'About 10'],
      ['Cannot use on?', ['Sorted array', 'Linked list random access', 'Static array', 'Vector'], 'Linked list random access'],
    ]
  ),
  'bubble-sort': pack(
    'bubble-sort',
    [
      ['Bubble sort compares?', ['Non-adjacent', 'Adjacent pairs', 'Pivot only', 'Heap parent'], 'Adjacent pairs'],
      ['Worst time?', ['O(n)', 'O(log n)', 'O(n²)', 'O(n log n)'], 'O(n²)'],
      ['Stable?', ['No', 'Yes', 'Depends on language only', 'Never'], 'Yes'],
      ['Best case with early exit?', ['O(n²)', 'O(n)', 'O(1)', 'O(log n)'], 'O(n)'],
      ['In-place?', ['No', 'Yes', 'Needs O(n) extra', 'Needs tree'], 'Yes'],
    ],
    [
      ['After pass i, last i elements are?', ['Unsorted', 'In correct final position', 'Removed', 'Negative'], 'In correct final position'],
      ['Optimized version stops when?', ['Always n passes', 'No swaps in pass', 'Array empty', 'Pivot found'], 'No swaps in pass'],
      ['Practical for large n?', ['Yes always', 'No, use merge/quick', 'Only on strings', 'Only on graphs'], 'No, use merge/quick'],
      ['Space complexity?', ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], 'O(1)'],
      ['Bubble vs insertion on nearly sorted?', ['Bubble always faster', 'Insertion often better', 'Same always', 'Both O(1) worst'], 'Insertion often better'],
    ]
  ),
}

// Generate packs for remaining topics from templates
const TOPIC_QUIZ_META: Record<string, { title: string; easyFacts: [string, string[], string][]; medFacts: [string, string[], string][] }> = {
  strings: {
    title: 'Strings',
    easyFacts: [
      ['String is sequence of?', ['Bits only', 'Characters', 'Edges', 'Heaps'], 'Characters'],
      ['Palindrome check often uses?', ['BFS', 'Two pointers', 'Dijkstra', 'Union find'], 'Two pointers'],
      ['Anagram problems use?', ['Stack', 'Frequency map', 'Heap only', 'Trie only'], 'Frequency map'],
      ['Substring vs subsequence?', ['Same thing', 'Substring is contiguous', 'Subsequence must be contiguous', 'Neither'], 'Substring is contiguous'],
      ['Typical char search naive?', ['O(1)', 'O(n)', 'O(log n)', 'O(n!)'], 'O(n)'],
    ],
    medFacts: [
      ['Sliding window reduces to?', ['O(n²) brute', 'O(n) with deque/window', 'O(log n)', 'O(1) always'], 'O(n) with deque/window'],
      ['KMP improves pattern search to?', ['O(n*m)', 'O(n+m)', 'O(n²)', 'O(log n)'], 'O(n+m)'],
      ['Immutable strings mean?', ['Faster edits', 'Edits may copy whole string', 'No memory', 'Only in C'], 'Edits may copy whole string'],
      ['Unicode complexity means?', ['One char one byte always', 'Graphemes may be multi-code-unit', 'No UTF-8', 'Only ASCII'], 'Graphemes may be multi-code-unit'],
      ['Longest common substring uses?', ['Only greedy', 'DP or suffix structures', 'Only stack', 'Only BFS'], 'DP or suffix structures'],
    ],
  },
  'linked-lists': {
    title: 'Linked Lists',
    easyFacts: [
      ['Access by index is?', ['O(1)', 'O(log n)', 'O(n)', 'O(1) amortized'], 'O(n)'],
      ['Insert at known node is?', ['O(n)', 'O(1) with pointer', 'O(log n)', 'O(n²)'], 'O(1) with pointer'],
      ['Node contains?', ['Only value', 'Value + pointer(s)', 'Only pointers', 'Hash'], 'Value + pointer(s)'],
      ['Singly linked has?', ['Two pointers per node', 'One next pointer', 'No pointers', 'Parent array'], 'One next pointer'],
      ['Head pointer points to?', ['Last node', 'First node', 'Middle', 'Null always'], 'First node'],
    ],
    medFacts: [
      ['Fast/slow pointers detect?', ['Sort', 'Cycle', 'Heap property', 'BST'], 'Cycle'],
      ['Reverse list is?', ['O(n) time O(1) space', 'O(n²)', 'O(log n)', 'Impossible'], 'O(n) time O(1) space'],
      ['Merge two sorted lists like merge sort merge is?', ['O(n+m)', 'O(nm)', 'O(1)', 'O(log(n+m))'], 'O(n+m)'],
      ['Doubly linked allows?', ['O(1) delete given node', 'O(1) index access', 'No backward walk', 'Only BFS'], 'O(1) delete given node'],
      ['Cache performance vs array?', ['Better', 'Worse due to scattered nodes', 'Same always', 'Always O(1)'], 'Worse due to scattered nodes'],
    ],
  },
  stack: {
    title: 'Stack',
    easyFacts: [
      ['Stack order?', ['FIFO', 'LIFO', 'Random', 'Sorted'], 'LIFO'],
      ['Push complexity?', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 'O(1)'],
      ['Valid parentheses uses?', ['Queue', 'Stack', 'Heap', 'Graph'], 'Stack'],
      ['DFS can use?', ['Queue only', 'Stack/recursion', 'Heap only', 'Hash only'], 'Stack/recursion'],
      ['Peek returns?', ['Bottom element', 'Top without remove', 'Random', 'Nothing'], 'Top without remove'],
    ],
    medFacts: [
      ['Monotonic stack helps?', ['Sort array', 'Next greater element', 'Hash strings', 'Union find'], 'Next greater element'],
      ['Stack overflow in recursion means?', ['Too many frames', 'Empty stack', 'Sorted array', 'Graph cycle'], 'Too many frames'],
      ['Implement with array and?', ['Head pointer', 'Top index', 'Bucket count', 'Graph adjacency'], 'Top index'],
      ['Expression evaluation uses stack for?', ['BFS order', 'Operators and operands', 'Heapify', 'Trie paths'], 'Operators and operands'],
      ['Stack vs queue?', ['Same', 'LIFO vs FIFO', 'Both FIFO', 'Neither linear'], 'LIFO vs FIFO'],
    ],
  },
  queue: {
    title: 'Queue',
    easyFacts: [
      ['Queue order?', ['LIFO', 'FIFO', 'Sorted', 'Random'], 'FIFO'],
      ['Enqueue is?', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 'O(1)'],
      ['BFS uses?', ['Stack', 'Queue', 'Heap only', 'Union find'], 'Queue'],
      ['Front removes?', ['Newest', 'Oldest', 'Random', 'Largest'], 'Oldest'],
      ['Circular queue fixes?', ['Sorting', 'Wasted space on dequeue', 'Binary search', 'Hash collision'], 'Wasted space on dequeue'],
    ],
    medFacts: [
      ['Deque allows?', ['Only FIFO', 'Push/pop both ends', 'Only stack ops', 'Only heap'], 'Push/pop both ends'],
      ['BFS shortest path on unweighted graph?', ['False', 'True', 'Only on trees', 'Only with DFS'], 'True'],
      ['Queue in linked list needs?', ['No pointers', 'Head and tail pointers', 'Only head', 'Parent array'], 'Head and tail pointers'],
      ['Sliding window max uses?', ['Bubble sort', 'Deque/monotonic queue', 'Trie', 'Union find'], 'Deque/monotonic queue'],
      ['Queue space for BFS?', ['O(1)', 'O(V) worst', 'O(E) only', 'O(log V)'], 'O(V) worst'],
    ],
  },
  'hash-table': {
    title: 'Hash Table',
    easyFacts: [
      ['Average lookup?', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 'O(1)'],
      ['Collision handling includes?', ['Only sorting', 'Chaining/open addressing', 'Only BFS', 'Only heap'], 'Chaining/open addressing'],
      ['Hash function maps key to?', ['Tree depth', 'Bucket index', 'Stack top', 'Graph edge'], 'Bucket index'],
      ['Worst case without good hash?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 'O(n)'],
      ['Load factor triggers?', ['Sort', 'Rehash/resize', 'BFS', 'Heapify'], 'Rehash/resize'],
    ],
    medFacts: [
      ['Chaining stores collisions in?', ['Sorted array', 'Linked lists in bucket', 'Heap', 'Stack'], 'Linked lists in bucket'],
      ['Open addressing probes?', ['Only heap', 'Linear/quadratic/double hashing', 'Graph edges', 'Trie paths'], 'Linear/quadratic/double hashing'],
      ['Cannot iterate keys in sorted order unless?', ['Always sorted', 'Extra structure like tree', 'Impossible ever', 'Using stack'], 'Extra structure like tree'],
      ['Java HashMap average?', ['O(n)', 'O(1)', 'O(log n) only', 'O(n²)'], 'O(1)'],
      ['Hash vs BST for exact lookup average?', ['BST faster', 'Hash often faster average', 'Same', 'Queue faster'], 'Hash often faster average'],
    ],
  },
  heap: {
    title: 'Heap',
    easyFacts: [
      ['Min-heap parent is?', ['Larger than children', 'Smaller than children', 'Equal always', 'Random'], 'Smaller than children'],
      ['Stored often as?', ['Linked list only', 'Array', 'Matrix only', 'Trie'], 'Array'],
      ['Extract-min is?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 'O(log n)'],
      ['Used for?', ['FIFO queue only', 'Priority queue', 'Hash only', 'String sort only'], 'Priority queue'],
      ['Heapify build is?', ['O(n log n)', 'O(n)', 'O(1)', 'O(n²)'], 'O(n)'],
    ],
    medFacts: [
      ['Parent index i has children?', ['i+1,i+2', '2i+1 and 2i+2', 'i/2 only', 'None'], '2i+1 and 2i+2'],
      ['Dijkstra uses?', ['Stack', 'Min-heap', 'Queue only', 'Union find only'], 'Min-heap'],
      ['Heap sort space?', ['O(n)', 'O(1) extra', 'O(log n) stack only', 'O(n²)'], 'O(1) extra'],
      ['kth largest can use?', ['Bubble sort only', 'Size-k heap', 'BFS', 'Trie walk'], 'Size-k heap'],
      ['Complete binary tree property means?', ['All levels full except possibly last filled left-to-right', 'Skewed chain', 'No array form', 'BST order'], 'All levels full except possibly last filled left-to-right'],
    ],
  },
  'binary-tree': {
    title: 'Binary Tree',
    easyFacts: [
      ['Max children per node?', ['1', '2', '3', 'Unlimited'], '2'],
      ['Traversal orders count?', ['1', '2', '3 main orders', 'Only 1', 'None'], '3 main orders'],
      ['Height is?', ['Node count', 'Longest root-to-leaf path', 'Leaf count', 'Degree'], 'Longest root-to-leaf path'],
      ['Leaf node has?', ['Two children', 'No children', 'One child always', 'Parent null'], 'No children'],
      ['Tree vs graph?', ['Graph has no cycles always', 'Tree connected acyclic', 'Same', 'Tree has weights always'], 'Tree connected acyclic'],
    ],
    medFacts: [
      ['In-order on BST gives?', ['Random', 'Sorted order', 'Reverse only', 'Level order'], 'Sorted order'],
      ['Max nodes at level L in full binary tree?', ['2^L', 'L^2', 'L', '2L'], '2^L'],
      ['Recursive DFS space?', ['O(1)', 'O(height)', 'O(n) always', 'O(log n) always'], 'O(height)'],
      ['Level-order uses?', ['Stack', 'Queue', 'Heap', 'Union find'], 'Queue'],
      ['Skewed tree height?', ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], 'O(n)'],
    ],
  },
  bst: {
    title: 'BST',
    easyFacts: [
      ['BST property?', ['Left < node < right', 'Heap property', 'FIFO', 'No order'], 'Left < node < right'],
      ['Search in balanced BST?', ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], 'O(log n)'],
      ['In-order traversal order?', ['Random', 'Sorted', 'Reverse heap', 'By level only'], 'Sorted'],
      ['Duplicate policy varies by?', ['Implementation', 'Always forbidden', 'Always multiple nodes', 'Graph rule'], 'Implementation'],
      ['Insert compares from?', ['Leaf only', 'Root downward', 'Random node', 'Queue front'], 'Root downward'],
    ],
    medFacts: [
      ['Unbalanced BST degrades to?', ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'], 'O(n)'],
      ['Successor with two children uses?', ['Left max of right subtree', 'Parent only', 'Random leaf', 'Heap root'], 'Left max of right subtree'],
      ['AVL/Red-Black aim for?', ['O(n) height', 'O(log n) height', 'O(1) height', 'No balance'], 'O(log n) height'],
      ['Delete three cases include?', ['Only leaf', '0/1/2 children cases', 'Only root', 'Only heap'], '0/1/2 children cases'],
      ['BST vs hash for range query?', ['Hash better', 'BST better', 'Same', 'Queue better'], 'BST better'],
    ],
  },
  trie: {
    title: 'Trie',
    easyFacts: [
      ['Trie edges represent?', ['Weights', 'Characters', 'Indices only', 'Hashes'], 'Characters'],
      ['Good for?', ['Exact float sort', 'Prefix search', 'Only graphs', 'Only stacks'], 'Prefix search'],
      ['Search time O(L) means?', ['L is array size', 'L is key length', 'L is log n', 'Constant'], 'L is key length'],
      ['Autocomplete uses?', ['Bubble sort', 'Trie', 'Union find', 'Heap only'], 'Trie'],
      ['Shared prefixes?', ['Waste space', 'Share paths save space', 'Impossible', 'Only in arrays'], 'Share paths save space'],
    ],
    medFacts: [
      ['Trie vs hash exact match?', ['Trie always faster', 'Hash often faster', 'Same always', 'Stack faster'], 'Hash often faster'],
      ['Compressed trie reduces?', ['Correctness', 'Node count', 'Alphabet', 'Nothing'], 'Node count'],
      ['Wildcard search harder because?', ['No structure', 'Many branches to explore', 'Only O(1)', 'Uses heap'], 'Many branches to explore'],
      ['Memory can be heavy when?', ['Few strings', 'Large alphabet sparse', 'Small keys', 'Only numbers'], 'Large alphabet sparse'],
      ['XOR trie variant used in?', ['Sorting', 'Bitwise problems', 'BFS only', 'Hash only'], 'Bitwise problems'],
    ],
  },
  graph: {
    title: 'Graph',
    easyFacts: [
      ['Graph consists of?', ['Only edges', 'Vertices and edges', 'Only heap', 'Only array'], 'Vertices and edges'],
      ['Directed edge means?', ['Both ways', 'One way', 'No direction', 'Only weights'], 'One way'],
      ['Adjacency list good for?', ['Dense only', 'Sparse graphs', 'No graphs', 'Only trees'], 'Sparse graphs'],
      ['Cycle is?', ['Path start=end', 'No edges', 'Only tree', 'Heap loop'], 'Path start=end'],
      ['Connected means?', ['No edges', 'Path between any two vertices', 'Only one node', 'Only DAG'], 'Path between any two vertices'],
    ],
    medFacts: [
      ['Adjacency matrix space?', ['O(V)', 'O(V²)', 'O(E)', 'O(1)'], 'O(V²)'],
      ['DAG has?', ['All cycles', 'No cycles', 'One cycle only', 'Undirected only'], 'No cycles'],
      ['Topological sort needs?', ['Cycle', 'DAG', 'Heap only', 'String'], 'DAG'],
      ['Undirected edge counted in list as?', ['One direction', 'Often two entries or one undirected', 'Never stored', 'Only matrix'], 'Often two entries or one undirected'],
      ['E is number of?', ['Vertices', 'Edges', 'Heaps', 'Tries'], 'Edges'],
    ],
  },
  'union-find': {
    title: 'Union Find',
    easyFacts: [
      ['Operations are?', ['Sort and search', 'Union and find', 'Push pop', 'Enqueue dequeue'], 'Union and find'],
      ['Find returns?', ['Edge weight', 'Component representative', 'Heap size', 'String'], 'Component representative'],
      ['Used in?', ['Bubble sort', 'Kruskal MST', 'String reverse', 'Trie insert'], 'Kruskal MST'],
      ['Path compression speeds?', ['Sort', 'Find', 'Hash', 'BFS'], 'Find'],
      ['Union by rank helps?', ['O(n) find always', 'Keep trees shallow', 'Sort edges', 'Heapify'], 'Keep trees shallow'],
    ],
    medFacts: [
      ['Nearly constant time means?', ['O(1) worst', 'Inverse Ackermann amortized', 'O(n²)', 'O(log n) worst only'], 'Inverse Ackermann amortized'],
      ['Detect cycle in undirected graph with?', ['BFS only', 'Union find on edges', 'Heap', 'Trie'], 'Union find on edges'],
      ['Connected components count via?', ['Sorting', 'Union find', 'Only DFS never', 'Hash only'], 'Union find'],
      ['Without compression/rank?', ['Still O(1)', 'Can degrade', 'Impossible', 'Uses queue'], 'Can degrade'],
      ['vs BFS connectivity?', ['Same memory always', 'UF good for incremental unions', 'BFS always faster insert', 'Only for DAG'], 'UF good for incremental unions'],
    ],
  },
  'selection-sort': {
    title: 'Selection Sort',
    easyFacts: [
      ['Each pass finds?', ['Maximum', 'Minimum of unsorted', 'Median', 'Random'], 'Minimum of unsorted'],
      ['Time complexity?', ['O(n)', 'O(n²)', 'O(n log n)', 'O(log n)'], 'O(n²)'],
      ['Swaps at most?', ['O(n²)', 'O(n)', 'O(1)', 'O(log n)'], 'O(n)'],
      ['Stable by default?', ['Yes', 'No', 'Always', 'Only on strings'], 'No'],
      ['In-place?', ['No', 'Yes', 'Needs O(n) array', 'Needs graph'], 'Yes'],
    ],
    medFacts: [
      ['Why not stable typical?', ['No swaps', 'Long-distance swap breaks order', 'Uses queue', 'Uses heap'], 'Long-distance swap breaks order'],
      ['Comparison count always?', ['O(n)', 'O(n²)', 'O(n log n)', 'O(1)'], 'O(n²)'],
      ['Use case?', ['Large production sort', 'Small n / teaching', 'External sort', 'Graph only'], 'Small n / teaching'],
      ['vs insertion on swaps?', ['More swaps', 'Selection fewer swaps', 'Same', 'Neither swaps'], 'Selection fewer swaps'],
      ['Finding min each pass scans?', ['Unsorted region', 'Entire array always from 0', 'Only pivot zone', 'Heap only'], 'Unsorted region'],
    ],
  },
  'insertion-sort': {
    title: 'Insertion Sort',
    easyFacts: [
      ['Builds?', ['Heap', 'Sorted prefix', 'Graph', 'Trie'], 'Sorted prefix'],
      ['Best case sorted input?', ['O(n²)', 'O(n)', 'O(1)', 'O(n log n)'], 'O(n)'],
      ['Stable?', ['No', 'Yes', 'Never', 'Only merge'], 'Yes'],
      ['Like sorting?', ['Cards in hand', 'Phone book pages thrown', 'Graph BFS', 'Hash buckets'], 'Cards in hand'],
      ['In-place?', ['No', 'Yes', 'O(n) extra required', 'Tree only'], 'Yes'],
    ],
    medFacts: [
      ['Good when?', ['Always largest n', 'Nearly sorted small arrays', 'Graph dense', 'String long'], 'Nearly sorted small arrays'],
      ['Worst time?', ['O(n)', 'O(n²)', 'O(log n)', 'O(n log n)'], 'O(n²)'],
      ['Used inside?', ['Timsort small runs', 'Dijkstra', 'Union find', 'Trie'], 'Timsort small runs'],
      ['Online algorithm means?', ['Needs full input first', 'Can sort as items arrive', 'Only offline', 'Uses heap'], 'Can sort as items arrive'],
      ['Shift elements to?', ['Left', 'Right for insert', 'Random', 'Heap parent'], 'Right for insert'],
    ],
  },
  'merge-sort': {
    title: 'Merge Sort',
    easyFacts: [
      ['Paradigm?', ['Greedy only', 'Divide and conquer', 'Brute force', 'Hash'], 'Divide and conquer'],
      ['Stable?', ['No', 'Yes', 'Never', 'Only bubble'], 'Yes'],
      ['Extra space?', ['O(1)', 'O(n)', 'O(log n)', 'None'], 'O(n)'],
      ['Time?', ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], 'O(n log n)'],
      ['Merge step combines?', ['Unsorted halves', 'Two sorted arrays', 'Heaps', 'Graphs'], 'Two sorted arrays'],
    ],
    medFacts: [
      ['External sort uses merge because?', ['Sequential access', 'In-place only', 'Unstable required', 'O(1) memory'], 'Sequential access'],
      ['Recursion depth?', ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], 'O(log n)'],
      ['Bottom-up merge avoids?', ['Comparisons', 'Recursion stack', 'Stability', 'Array'], 'Recursion stack'],
      ['Inversions count can use?', ['BFS', 'Merge sort merge step', 'Stack only', 'Trie'], 'Merge sort merge step'],
      ['Worst vs quick average?', ['Merge worse', 'Both O(n log n) guaranteed vs quick avg', 'Quick always stable', 'Same memory'], 'Both O(n log n) guaranteed vs quick avg'],
    ],
  },
  'quick-sort': {
    title: 'Quick Sort',
    easyFacts: [
      ['Partition around?', ['Median always sorted', 'Pivot', 'Heap root', 'Queue front'], 'Pivot'],
      ['Average time?', ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], 'O(n log n)'],
      ['In-place?', ['No', 'Yes', 'Needs O(n)', 'Graph only'], 'Yes'],
      ['Worst case?', ['O(n log n)', 'O(n²)', 'O(n)', 'O(1)'], 'O(n²)'],
      ['Cache friendly?', ['No', 'Often yes', 'Never', 'Only merge'], 'Often yes'],
    ],
    medFacts: [
      ['Random pivot helps?', ['Worst always', 'Avoid bad partitions', 'Stability', 'Extra memory'], 'Avoid bad partitions'],
      ['3-way partition for?', ['Strings only', 'Many duplicate keys', 'Graphs', 'Heaps'], 'Many duplicate keys'],
      ['Tail recursion on smaller side optimizes?', ['Space to O(log n)', 'Time to O(n)', 'Stability', 'Uses queue'], 'Space to O(log n)'],
      ['Stable?', ['Yes default', 'Typically not stable', 'Always', 'Like merge'], 'Typically not stable'],
      ['Library sort often?', ['Bubble', 'Quick/intro sort hybrid', 'Selection', 'Only heap'], 'Quick/intro sort hybrid'],
    ],
  },
  'heap-sort': {
    title: 'Heap Sort',
    easyFacts: [
      ['Uses structure?', ['Queue', 'Heap', 'Trie', 'Graph'], 'Heap'],
      ['Time?', ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], 'O(n log n)'],
      ['In-place?', ['No', 'Yes', 'O(n) extra', 'Needs graph'], 'Yes'],
      ['Stable?', ['Yes', 'No', 'Always', 'Like merge'], 'No'],
      ['Extract step places max at?', ['Start', 'End of array', 'Middle', 'Heap root only'], 'End of array'],
    ],
    medFacts: [
      ['Build heap O(n) uses?', ['Bubble', 'Heapify bottom-up', 'BFS', 'Hash'], 'Heapify bottom-up'],
      ['Worst case guaranteed unlike?', ['Merge', 'Quick average case issues', 'Insertion', 'Bubble'], 'Quick average case issues'],
      ['Practical vs quick?', ['Always faster', 'Often slower constants', 'Same speed', 'Only small n'], 'Often slower constants'],
      ['Sorts by building?', ['BST', 'Max-heap then extract', 'Queue', 'Trie'], 'Max-heap then extract'],
      ['Space beyond array?', ['O(n)', 'O(1)', 'O(log n) stack', 'O(n²)'], 'O(1)'],
    ],
  },
  'linear-search': {
    title: 'Linear Search',
    easyFacts: [
      ['Works on?', ['Sorted only', 'Any array', 'Heap only', 'Graph only'], 'Any array'],
      ['Time?', ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], 'O(n)'],
      ['Compares until?', ['Found or end', 'Mid only', 'Heap empty', 'Graph visited'], 'Found or end'],
      ['Space?', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 'O(1)'],
      ['Simplest?', ['No', 'Yes among searches', 'Only for graphs', 'Only with trie'], 'Yes among searches'],
    ],
    medFacts: [
      ['When acceptable?', ['Huge n always', 'Small n or unsorted', 'Only BST', 'Only hash'], 'Small n or unsorted'],
      ['Sentinel optimization?', ['Remove comparisons', 'Extra guard element', 'Uses heap', 'Uses BFS'], 'Extra guard element'],
      ['Average comparisons if present?', ['n', 'n/2', 'log n', '1'], 'n/2'],
      ['vs binary requirement?', ['Binary needs sorted', 'Linear any order', 'Same', 'Binary unsorted ok'], 'Binary needs sorted'],
      ['Parallel linear?', ['Impossible', 'Possible but rarely better', 'Always O(1)', 'Uses stack'], 'Possible but rarely better'],
    ],
  },
  bfs: {
    title: 'BFS',
    easyFacts: [
      ['Uses?', ['Stack', 'Queue', 'Heap only', 'Union find only'], 'Queue'],
      ['Explores?', ['Deepest first', 'Level by level', 'Random', 'Sorted order'], 'Level by level'],
      ['Shortest path on?', ['Weighted any', 'Unweighted graph', 'Only tree', 'Only DAG'], 'Unweighted graph'],
      ['Time?', ['O(V²) only', 'O(V+E)', 'O(V)', 'O(1)'], 'O(V+E)'],
      ['Needs visited to?', ['Sort', 'Avoid reprocessing', 'Heapify', 'Hash only'], 'Avoid reprocessing'],
    ],
    medFacts: [
      ['BFS tree from start is?', ['Shortest path tree unweighted', 'MST', 'Heap', 'BST'], 'Shortest path tree unweighted'],
      ['Space worst?', ['O(1)', 'O(V)', 'O(E) only', 'O(log V)'], 'O(V)'],
      ['vs DFS for shortest unweighted?', ['DFS better', 'BFS correct', 'Same', 'Neither'], 'BFS correct'],
      ['Bidirectional BFS optimizes?', ['Sort', 'Meet in middle on graphs', 'Heap sort', 'Trie'], 'Meet in middle on graphs'],
      ['Layer k contains nodes at?', ['Distance k from start', 'Height k in tree only', 'Random', 'Weight k'], 'Distance k from start'],
    ],
  },
  dfs: {
    title: 'DFS',
    easyFacts: [
      ['Uses?', ['Queue', 'Stack/recursion', 'Heap only', 'Hash only'], 'Stack/recursion'],
      ['Goes?', ['Level order', 'Deep before backtrack', 'Sorted', 'Random only'], 'Deep before backtrack'],
      ['Time?', ['O(V+E)', 'O(V²) only', 'O(1)', 'O(n²)'], 'O(V+E)'],
      ['Detect cycle in directed graph via?', ['BFS only', 'DFS colors/recursion stack', 'Heap', 'Trie'], 'DFS colors/recursion stack'],
      ['Preorder on trees is?', ['BFS', 'DFS type', 'Heap', 'Hash'], 'DFS type'],
    ],
    medFacts: [
      ['Topological sort uses?', ['BFS only', 'DFS finish times', 'Heap sort', 'Union find only'], 'DFS finish times'],
      ['Space on tree?', ['O(V)', 'O(height)', 'O(E)', 'O(1) always'], 'O(height)'],
      ['Connected components on undirected?', ['Only BFS', 'DFS/BFS both work', 'Only heap', 'Only hash'], 'DFS/BFS both work'],
      ['Iterative DFS uses?', ['Queue', 'Explicit stack', 'Heap', 'Trie'], 'Explicit stack'],
      ['Maze solving often?', ['BFS only', 'DFS backtracking', 'Dijkstra only', 'Hash only'], 'DFS backtracking'],
    ],
  },
  dijkstra: {
    title: 'Dijkstra',
    easyFacts: [
      ['Finds?', ['MST', 'Shortest paths from source', 'Topological order', 'Trie paths'], 'Shortest paths from source'],
      ['Requires?', ['Negative edges ok', 'Non-negative weights', 'Unweighted only', 'No weights'], 'Non-negative weights'],
      ['Uses?', ['Queue only', 'Priority queue/heap', 'Stack only', 'Union find only'], 'Priority queue/heap'],
      ['Greedy choice?', ['Largest edge', 'Smallest distance node', 'Random', 'FIFO'], 'Smallest distance node'],
      ['Time with heap?', ['O(V²) only', 'O((V+E) log V)', 'O(V+E)', 'O(1)'], 'O((V+E) log V)'],
    ],
    medFacts: [
      ['Cannot handle?', ['Positive weights', 'Negative edge weights', 'Undirected', 'Multiple sources'], 'Negative edge weights'],
      ['Relax edge updates?', ['Heap only', 'Distance if shorter', 'Stack', 'Sort'], 'Distance if shorter'],
      ['Bellman-Ford when?', ['All non-negative', 'Negative edges exist', 'Only trees', 'Only unweighted'], 'Negative edges exist'],
      ['Early exit when?', ['All nodes visited', 'Target distance finalized if only one target', 'Never', 'Heap empty'], 'Target distance finalized if only one target'],
      ['vs BFS?', ['Same always', 'Dijkstra weighted', 'BFS weighted', 'Neither graphs'], 'Dijkstra weighted'],
    ],
  },
  'fibonacci-dp': {
    title: 'Fibonacci DP',
    easyFacts: [
      ['Naive recursion time?', ['O(n)', 'O(2^n)', 'O(n log n)', 'O(1)'], 'O(2^n)'],
      ['DP reduces to?', ['O(2^n)', 'O(n)', 'O(log n)', 'O(n²)'], 'O(n)'],
      ['Overlapping subproblems?', ['No', 'Yes', 'Only graphs', 'Only greedy'], 'Yes'],
      ['Tabulation builds?', ['Top-down only', 'Bottom-up table', 'Graph only', 'Stack only'], 'Bottom-up table'],
      ['Space optimized Fib uses?', ['O(n) array', 'O(1) two variables', 'O(n²)', 'O(log n) stack'], 'O(1) two variables'],
    ],
    medFacts: [
      ['Memoization is?', ['Bottom-up only', 'Top-down cache', 'Greedy', 'Divide only'], 'Top-down cache'],
      ['Optimal substructure means?', ['Greedy works always', 'Optimal solution from subproblems', 'No DP', 'Only BFS'], 'Optimal solution from subproblems'],
      ['Matrix exponentiation Fib?', ['O(n)', 'O(log n)', 'O(2^n)', 'O(n²)'], 'O(log n)'],
      ['DP vs naive for n=50?', ['Same', 'Huge speedup', 'Slower', 'Only stack'], 'Huge speedup'],
      ['State definition fib(i)=?', ['fib(i-1)+fib(i-2)', 'i factorial', 'i squared', 'Graph edge'], 'fib(i-1)+fib(i-2)'],
    ],
  },
  knapsack: {
    title: 'Knapsack',
    easyFacts: [
      ['0/1 knapsack each item?', ['Unlimited', 'Once or skip', 'Twice required', 'Fractional always'], 'Once or skip'],
      ['DP table dimensions?', ['Items x capacity', 'Only items', 'Only capacity', 'Graph VxE'], 'Items x capacity'],
      ['Goal?', ['Min weight', 'Max value within weight', 'Sort items', 'Count paths'], 'Max value within weight'],
      ['Greedy by value/weight fails?', ['Never', 'Can fail', 'Always optimal', 'Only on trees'], 'Can fail'],
      ['Time pseudo?', ['O(1)', 'O(nW)', 'O(n+E)', 'O(log n)'], 'O(nW)'],
    ],
    medFacts: [
      ['Space optimize 1D array?', ['Impossible', 'Possible O(W)', 'Needs O(nW) always', 'Uses graph'], 'Possible O(W)'],
      ['Unbounded knapsack differs?', ['Each item once', 'Unlimited copies allowed', 'No DP', 'Only greedy'], 'Unlimited copies allowed'],
      ['Subset sum is knapsack with?', ['Values only=weights', 'value=weight', 'Graph edges', 'Heap keys'], 'value=weight'],
      ['NP-complete means?', ['Always polynomial', 'No known poly worst for general', 'O(1)', 'Only greedy'], 'No known poly worst for general'],
      ['Traceback reconstructs?', ['Graph', 'Chosen items', 'Heap', 'Trie'], 'Chosen items'],
    ],
  },
  lcs: {
    title: 'LCS',
    easyFacts: [
      ['LCS means?', ['Longest common substring must be contiguous', 'Longest common subsequence', 'Shortest path', 'Heap height'], 'Longest common subsequence'],
      ['DP table size?', ['(m+1)x(n+1)', 'mxn only', 'm+n', '1'], '(m+1)x(n+1)'],
      ['Match chars?', ['Diagonal +1', 'Always reset', 'Only left', 'Only up'], 'Diagonal +1'],
      ['Mismatch takes?', ['max(left,up)', 'zero', 'stop', 'multiply'], 'max(left,up)'],
      ['Applications?', ['Diff tools', 'Bio similarity', 'Heap sort', 'Graph only'], 'Diff tools'],
    ],
    medFacts: [
      ['Space Hirschberg?', ['O(1)', 'Better space reconstruction', 'O(mn) only possible', 'Uses stack only'], 'Better space reconstruction'],
      ['Substring vs subsequence DP differs?', ['Same table', 'Substring resets on mismatch', 'No DP', 'Only greedy'], 'Substring resets on mismatch'],
      ['Time?', ['O(m+n)', 'O(mn)', 'O(m log n)', 'O(1)'], 'O(mn)'],
      ['LCS length 0 when?', ['No common char in order', 'Different lengths', 'Same strings', 'Always 1'], 'No common char in order'],
      ['Edit distance related to?', ['Unrelated', 'LCS variant insert/delete', 'Only heap', 'Only BFS'], 'LCS variant insert/delete'],
    ],
  },
  'activity-selection': {
    title: 'Activity Selection',
    easyFacts: [
      ['Greedy picks?', ['Longest activity', 'Earliest finish time', 'Random', 'Largest weight'], 'Earliest finish time'],
      ['Goal?', ['Max count', 'Min count', 'Min weight', 'Sort vertices'], 'Max count'],
      ['Sort by?', ['Start time', 'Finish time', 'Weight', 'Name'], 'Finish time'],
      ['Optimal?', ['Never', 'Yes with greedy', 'Only DP', 'Only BFS'], 'Yes with greedy'],
      ['Intervals overlap if?', ['Start equal', 'Start < other finish', 'Same finish', 'Different lengths'], 'Start < other finish'],
    ],
    medFacts: [
      ['Proof technique?', ['Exchange argument', 'Induction only on trees', 'Hash proof', 'Heap proof'], 'Exchange argument'],
      ['Weighted version?', ['Same greedy', 'Generally needs DP', 'O(1)', 'BFS'], 'Generally needs DP'],
      ['Time after sort?', ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'], 'O(n log n)'],
      ['Resource scheduling analogy?', ['CPU/memory scheduling', 'Only sorting', 'Only graphs', 'Only strings'], 'CPU/memory scheduling'],
      ['Compatible if?', ['Always overlap ok', 'New start >= last finish', 'Same start', 'Finish before start'], 'New start >= last finish'],
    ],
  },
  'huffman-coding': {
    title: 'Huffman Coding',
    easyFacts: [
      ['Builds?', ['BST', 'Prefix-free tree', 'Queue only', 'Graph MST'], 'Prefix-free tree'],
      ['Merge repeatedly?', ['Largest two', 'Two smallest frequencies', 'Random', 'First two'], 'Two smallest frequencies'],
      ['Frequent chars get?', ['Long codes', 'Shorter codes', 'Same length', 'No code'], 'Shorter codes'],
      ['Uses?', ['Stack', 'Min-heap', 'Union find', 'BFS'], 'Min-heap'],
      ['Prefix-free means?', ['Codes can prefix each other', 'No code is prefix of another', 'Only one char', 'Fixed length'], 'No code is prefix of another'],
    ],
    medFacts: [
      ['Optimal for?', ['Exact symbol probabilities', 'Any compression', 'Sorting', 'Graph shortest path'], 'Exact symbol probabilities'],
      ['Time?', ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'], 'O(n log n)'],
      ['vs fixed-length encoding?', ['Worse always', 'Better when frequencies skewed', 'Same', 'Only for graphs'], 'Better when frequencies skewed'],
      ['Tie-breaking affects?', ['Correctness', 'Tree shape only', 'Impossible', 'Heap size'], 'Tree shape only'],
      ['Decode walks?', ['Heap', 'Trie from root', 'Queue', 'Stack only'], 'Trie from root'],
    ],
  },
}

for (const [slug, meta] of Object.entries(TOPIC_QUIZ_META)) {
  if (!PACKS[slug]) {
    PACKS[slug] = pack(slug, meta.easyFacts, meta.medFacts)
  }
}

/** 10 questions per session: 5 easy + 5 medium */
export function getQuizSession(topicSlug: string): QuizQuestion[] {
  const p = PACKS[topicSlug]
  if (!p) {
    return getGenericQuiz(topicSlug)
  }
  return [
    ...p.easy.slice(0, 5).map((q) => ({ ...q, difficulty: 'easy' as const })),
    ...p.medium.slice(0, 5).map((q) => ({ ...q, difficulty: 'medium' as const })),
  ]
}

export function getQuizByDifficulty(topicSlug: string, difficulty: 'easy' | 'medium' | 'hard'): QuizQuestion[] {
  const p = PACKS[topicSlug]
  if (!p) return getGenericQuiz(topicSlug).filter((q) => q.difficulty === difficulty)
  const list = difficulty === 'easy' ? p.easy : difficulty === 'medium' ? p.medium : p.medium
  return list.map((q) => ({ ...q, difficulty }))
}

function getGenericQuiz(slug: string): QuizQuestion[] {
  return [
    { id: `${slug}-g1`, type: 'mcq', question: `What category is ${slug}?`, options: ['DSA topic', 'Database only', 'CSS only', 'Network only'], correct_answer: 'DSA topic', difficulty: 'easy' },
    { id: `${slug}-g2`, type: 'mcq', question: 'Visual learning helps by?', options: ['Seeing steps', 'Only reading', 'Avoiding practice', 'Skipping basics'], correct_answer: 'Seeing steps', difficulty: 'easy' },
    ...Array.from({ length: 8 }, (_, i) => ({
      id: `${slug}-g${i + 3}`,
      type: 'mcq' as const,
      question: `Review step ${i + 1} of the visualization for this topic.`,
      options: ['Understood', 'Need replay', 'Skip', 'Unrelated'],
      correct_answer: 'Understood',
      difficulty: (i < 4 ? 'easy' : 'medium') as 'easy' | 'medium',
    })),
  ]
}

export const ALL_TOPIC_SLUGS = Object.keys(PACKS)
