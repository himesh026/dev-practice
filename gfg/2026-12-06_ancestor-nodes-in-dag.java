// Problem   : Ancestor Nodes in DAG
// Difficulty: Medium
// Tags      : [object Object]
// Language  : Java
// Date      : 2026-12-06
// ───────────────────────────────────────────────────────
import java.util.*;
// Time complexity: O(V * (V + E)) using DFS/BFS or O(V * (V + E) / 64) with BitSets
// Space complexity: O(V^2) to store ancestor sets for all nodes
public class Solution {
    public static List<TreeSet<Integer>> findAllAncestors(int n, int[][] edges) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
        for (int[] edge : edges) {
            graph.get(edge[0]).add(edge[1]); // build graph
        }
        List<TreeSet<Integer>> ancestors = new ArrayList<>();
        for (int i = 0; i < n; i++) ancestors.add(new TreeSet<>());
        int[] inDegree = new int[n];
        for (int[] edge : edges) inDegree[edge[1]]++;
        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < n; i++) {
            if (inDegree[i] == 0) queue.offer(i);
        }
        while (!queue.isEmpty()) {
            int u = queue.poll();
            for (int v : graph.get(u)) {
                ancestors.get(v).add(u); // u is direct ancestor
                ancestors.get(v).addAll(ancestors.get(u)); // all ancestors of u are ancestors of v
                inDegree[v]--;
                if (inDegree[v] == 0) queue.offer(v);
            }
        }
        return ancestors;
    }
    public static void main(String[] args) {
        int n = 5;
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}, {3, 4}};
        List<TreeSet<Integer>> result = findAllAncestors(n, edges);
        for (int i = 0; i < n; i++) {
            System.out.println("Node " + i + " ancestors: " + result.get(i));
        }
    }
}
