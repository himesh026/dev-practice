// Problem   : Ancestor Nodes in DAG
// Difficulty: Medium
// Tags      : [object Object]
// Language  : JavaScript
// Date      : 2026-12-05
// ───────────────────────────────────────────────────────
// Time complexity: O(V * (V + E)) where V is vertices and E is edges, using DFS/BFS for reachability.
// Space complexity: O(V + E) for the adjacency list and visited sets.

const findAncestors = (n, edges) => {
    // Build reverse adjacency list: child -> list of parents
    const parentList = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) {
        parentList[v].push(u);
    }

    // Function to find all ancestors of a given node using BFS
    const getAncestorsForNode = (node) => {
        const visited = new Uint8Array(n);
        const queue = [node];
        visited[node] = 1;
        const ancestors = [];

        while (queue.length > 0) {
            const curr = queue.shift();
            for (const parent of parentList[curr]) {
                if (!visited[parent]) {
                    visited[parent] = 1;
                    queue.push(parent);
                    ancestors.push(parent);
                }
            }
        }
        
        // Return sorted list of ancestors for each node
        ancestors.sort((a, b) => a - b);
        return ancestors;
    };

    // Compute ancestors for all nodes
    const result = [];
    for (let i = 0; i < n; i++) {
        result.push(getAncestorsForNode(i));
    }

    return result;
};

// Example usage to verify correctness
const numNodes = 8;
const dagEdges = [
    [0, 3],
    [0, 4],
    [1, 3],
    [2, 4],
    [2, 7],
    [3, 5],
    [3, 6],
    [4, 6]
];

const computedAncestors = findAncestors(numNodes, dagEdges);
console.log("Ancestors result:", computedAncestors);
