// Problem   : Graph is Tree or Not
// Difficulty: Medium
// Tags      : [object Object]
// Language  : Java
// Date      : 2026-12-16
// ───────────────────────────────────────────────────────
import java.util.*;

public class Solution {
    // Time complexity: O(V + E) where V is vertices and E is edges
    // Space complexity: O(V + E) for adjacency list and recursion stack
    
    static boolean isTree(int n, int[][] edges) {
        // A tree with n vertices must have exactly n - 1 edges
        if (edges.length != n - 1) return false;
        
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] edge : edges) {
            adj.get(edge[0]).add(edge[1]);
            adj.get(edge[1]).add(edge[0]);
        }
        
        boolean[] visited = new boolean[n];
        // Check if graph is connected and has no cycles
        if (!dfs(0, -1, adj, visited)) return false;
        
        // Ensure all vertices were reached (connected graph)
        for (boolean v : visited) {
            if (!v) return false;
        }
        
        return true;
    }
    
    static boolean dfs(int curr, int parent, List<List<Integer>> adj, boolean[] visited) {
        visited[curr] = true;
        for (int neighbor : adj.get(curr)) {
            if (neighbor == parent) continue;
            if (visited[neighbor]) return false; // Cycle detected
            if (!dfs(neighbor, curr, adj, visited)) return false;
        }
        return true;
    }
    
    public static void main(String[] args) {
        int n = 5;
        int[][] edges = {
            {0, 1}, {0, 2}, {0, 3}, {1, 4}
        };
        
        boolean result = isTree(n, edges);
        System.out.println("Is the graph a tree? " + result);
    }
}
