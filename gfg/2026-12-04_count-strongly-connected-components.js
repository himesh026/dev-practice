// Problem   : Count Strongly Connected Components
// Difficulty: Medium
// Tags      : [object Object]
// Language  : JavaScript
// Date      : 2026-12-04
// ───────────────────────────────────────────────────────
// Time complexity: O(V + E)
// Space complexity: O(V + E)

const countSCCs = (numVertices, edges) => {
    // Build adjacency list for graph and its transpose
    const graph = Array.from({ length: numVertices }, () => []);
    const transpose = Array.from({ length: numVertices }, () => []);

    for (const [u, v] of edges) {
        graph[u].push(v);
        transpose[v].push(u);
    }

    const visited = new Array(numVertices).fill(false);
    const order = [];

    // First DFS to compute finishing times
    const dfs1 = (u) => {
        visited[u] = true;
        for (const v of graph[u]) {
            if (!visited[v]) {
                dfs1(v);
            }
        }
        order.push(u);
    };

    for (let i = 0; i < numVertices; i++) {
        if (!visited[i]) {
            dfs1(i);
        }
    }

    visited.fill(false);
    let sccCount = 0;

    // Second DFS on transposed graph in order of decreasing finishing times
    const dfs2 = (u) => {
        visited[u] = true;
        for (const v of transpose[u]) {
            if (!visited[v]) {
                dfs2(v);
            }
        }
    };

    while (order.length > 0) {
        const u = order.pop();
        if (!visited[u]) {
            dfs2(u);
            sccCount++;
        }
    }

    return sccCount;
};

// Example usage to verify correctness
const vertices = 5;
const directedEdges = [
    [0, 2],
    [2, 1],
    [1, 0],
    [0, 3],
    [3, 4]
];

const result = countSCCs(vertices, directedEdges);
console.log(`Number of Strongly Connected Components: ${result}`);
