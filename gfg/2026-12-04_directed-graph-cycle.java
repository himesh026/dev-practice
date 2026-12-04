// Problem   : Directed Graph Cycle
// Difficulty: Medium
// Tags      : [object Object]
// Language  : Java
// Date      : 2026-12-04
// ───────────────────────────────────────────────────────
import java.util.*;
public class Solution {
// Time complexity: O(V + E)
// Space complexity: O(V)
    public static boolean hasCycle(int numNodes, List<List<Integer>> adjList) {
        int[] visited = new int[numNodes]; // 0: unvisited, 1: visiting, 2: visited
        for (int i = 0; i < numNodes; i++) {
            if (visited[i] == 0) {
                if (dfs(i, adjList, visited)) return true;
            }
        }
        return false;
    }
    private static boolean dfs(int node, List<List<Integer>> adj, int[] vis) {
        vis[node] = 1; // Mark as currently visiting in recursion stack
        for (int neighbor : adj.get(node)) {
            if (vis[neighbor] == 1) return true; // Cycle detected
            if (vis[neighbor] == 0) {
                if (dfs(neighbor, adj, vis)) return true;
            }
        }
        vis[node] = 2; // Mark as fully visited
        return false;
    }
    public static void main(String[] args) {
        int n = 4;
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
        graph.get(0).add(1);
        graph.get(1).add(2);
        graph.get(2).add(3);
        graph.get(3).add(1); // Creates cycle 1 -> 2 -> 3 -> 1
        boolean result = hasCycle(n, graph);
        System.out.println("Cycle detected: " + result);
    }
}
