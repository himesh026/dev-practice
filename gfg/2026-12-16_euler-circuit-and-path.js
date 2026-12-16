// Problem   : Euler Circuit and Path
// Difficulty: Medium
// Tags      : [object Object]
// Language  : JavaScript
// Date      : 2026-12-16
// ───────────────────────────────────────────────────────
// Time complexity: O(V + E)
// Space complexity: O(V + E)
const fs = require('fs');

const solveEuler = () => {
    const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
    if (input.length < 2) return;
    
    const n = parseInt(input[0]);
    const m = parseInt(input[1]);
    
    const adj = Array.from({ length: n + 1 }, () => []);
    const inDegree = new Array(n + 1).fill(0);
    const outDegree = new Array(n + 1).fill(0);
    
    let idx = 2;
    for (let i = 0; i < m; i++) {
        const u = parseInt(input[idx++]);
        const v = parseInt(input[idx++]);
        adj[u].push({ to: v, id: i + 1 });
        outDegree[u]++;
        inDegree[v]++;
    }
    
    // Check degree conditions for directed Eulerian path/circuit
    let startNode = 1;
    let diffCount = 0;
    let startCount = 0;
    let endCount = 0;
    
    for (let i = 1; i <= n; i++) {
        if (outDegree[i] - inDegree[i] === 1) {
            startCount++;
            startNode = i;
            diffCount++;
        } else if (inDegree[i] - outDegree[i] === 1) {
            endCount++;
            diffCount++;
        } else if (outDegree[i] !== inDegree[i]) {
            console.log("IMPOSSIBLE");
            return;
        }
    }
    
    if (!((diffCount === 0) || (diffCount === 2 && startCount === 1 && endCount === 1))) {
        console.log("IMPOSSIBLE");
        return;
    }
    
    // Hierholzer's algorithm to find Eulerian path
    const path = [];
    const stack = [startNode];
    const edgeUsed = new Array(m + 1).fill(false);
    const ptr = new Array(n + 1).fill(0);
    
    while (stack.length > 0) {
        const u = stack[stack.length - 1];
        if (ptr[u] < adj[u].length) {
            const edge = adj[u][ptr[u]++];
            if (!edgeUsed[edge.id]) {
                edgeUsed[edge.id] = true;
                stack.push(edge.to);
            }
        } else {
            path.push(stack.pop());
        }
    }
    
    path.reverse();
    
    if (path.length !== m + 1) {
        console.log("IMPOSSIBLE");
        return;
    }
    
    console.log(path.join(' '));
};

solveEuler();
