// Problem   : Minimum Weight Cycle
// Difficulty: Hard
// Tags      : [object Object]
// Language  : JavaScript
// Date      : 2026-12-09
// ───────────────────────────────────────────────────────
// Time complexity: O(V * (E log V)) using Dijkstra's algorithm for each edge
// Space complexity: O(V + E) for the graph representation and priority queue
const findMinWeightCycle = (n, edges) => {
  // Build adjacency list with edge weights
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    graph[u].push({ to: v, weight: w });
    graph[v].push({ to: u, weight: w });
  }

  let minCycle = Infinity;

  // Function for simple min-priority queue (array-based for simplicity in constraints)
  class MinPriorityQueue {
    constructor() { this.data = []; }
    enqueue(element, priority) {
      this.data.push({ element, priority });
      this.data.sort((a, b) => a.priority - b.priority);
    }
    dequeue() { return this.data.shift(); }
    isEmpty() { return this.data.length === 0; }
  }

  // Iterate over each edge to find the minimum cycle containing it
  for (let i = 0; i < edges.length; i++) {
    const [u, v, weight] = edges[i];

    // Temporarily remove the current edge to find shortest path between u and v
    const dist = new Array(n).fill(Infinity);
    const pq = new MinPriorityQueue();
    dist[u] = 0;
    pq.enqueue(u, 0);

    while (!pq.isEmpty()) {
      const { element: curr, priority: d } = pq.dequeue();
      if (curr === v) break; // Reached target endpoint
      if (d > dist[curr]) continue;

      for (const edge of graph[curr]) {
        // Skip the exact edge we are testing
        if ((curr === u && edge.to === v && edge.weight === weight) ||
            (curr === v && edge.to === u && edge.weight === weight)) {
          continue;
        }

        if (dist[curr] + edge.weight < dist[edge.to]) {
          dist[edge.to] = dist[curr] + edge.weight;
          pq.enqueue(edge.to, dist[edge.to]);
        }
      }
    }

    // If a path exists between u and v without the edge, we found a cycle
    if (dist[v] !== Infinity) {
      minCycle = Math.min(minCycle, dist[v] + weight);
    }
  }

  return minCycle === Infinity ? -1 : minCycle;
};

// Example usage:
const n = 4;
const edges = [
  [0, 1, 1],
  [1, 2, 2],
  [2, 3, 3],
  [3, 0, 4],
  [0, 2, 10]
];
console.log(findMinWeightCycle(n, edges));
