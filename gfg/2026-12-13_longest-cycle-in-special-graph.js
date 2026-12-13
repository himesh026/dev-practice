// Problem   : Longest Cycle in Special Graph
// Difficulty: Hard
// Tags      : [object Object]
// Language  : JavaScript
// Date      : 2026-12-13
// ───────────────────────────────────────────────────────
// Time complexity: O(N), where N is the number of nodes, as each node is visited at most twice.
// Space complexity: O(N), for tracking visited states, distances, and recursion stack.
const longestCycle = (edges) => {
    const n = edges.length;
    const visited = new Uint8Array(n); // 0: unvisited, 1: visiting, 2: visited
    const dist = new Int32Array(n);
    let maxCycle = -1;

    // DFS helper to traverse the functional
