// Problem   : Euler Circuit and Path
// Difficulty: Medium
// Tags      : [object Object]
// Language  : Java
// Date      : 2026-12-16
// ───────────────────────────────────────────────────────
import java.util.*;

// Time complexity: O(V + E) where V is vertices and E is edges
// Space complexity: O(V + E) for adjacency list and recursion stack
public class Solution {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (!scanner.hasNextInt()) return;
        int n = scanner.nextInt();
        int m = scanner.nextInt();
        List<LinkedList<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new LinkedList<>());
        int[] inDegree = new int[n + 1];
        int[] outDegree = new int[n + 1];
        for (int i = 0; i < m; i++) {
            int u = scanner.nextInt();
            int v = scanner.nextInt();
            adj.get(u).add(new int[]{v, i + 1});
            outDegree[u]++;
            inDegree[v]++;
        }
        // Check Euler path/circuit conditions
        int start = 1, odds = 0;
        for (int i = 1; i <= n; i++) {
            if (outDegree[i] - inDegree[i] == 1) { start = i; odds++; }
            else if (inDegree[i] - outDegree[i] == 1) { odds++; }
            else if (inDegree[i] != outDegree[i]) { System.out.println("IMPOSSIBLE"); return; }
        }
        if (odds > 0 && odds != 2) { System.out.println("IMPOSSIBLE"); return; }
        List<Integer> path = new LinkedList<>();
        dfs(start, adj, outDegree, path);
        if (path.size() != m + 1) { System.out.println("IMPOSSIBLE"); return; }
        Collections.reverse(path);
        for (int i = 0; i < path.size(); i++) {
            System.out.print(path.get(i) + (i == path.size() - 1 ? "" : " "));
        }
    }
    private static void dfs(int u, List<LinkedList<int[]>> adj, int[] outDegree, List<Integer> path) {
        while (!adj.get(u).isEmpty()) {
            int[] edge = adj.get(u).pollFirst();
            dfs(edge[0], adj, outDegree, path);
        }
        path.add(u);
    }
}
