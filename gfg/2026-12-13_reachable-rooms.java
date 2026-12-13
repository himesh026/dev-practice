// Problem   : Reachable Rooms
// Difficulty: Hard
// Tags      : [object Object]
// Language  : Java
// Date      : 2026-12-13
// ───────────────────────────────────────────────────────
import java.util.*;

// Time complexity: O(V + E) where V is rooms and E is hallways
// Space complexity: O(V + E) for adjacency list and visited set
public class Solution {
    public static int countReachableRooms(int n, int[][] hallways) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }
        for (int[] h : hallways) {
            graph.get(h[0]).add(h[1]);
            graph.get(h[1]).add(h[0]);
        }
        
        boolean[] visited = new boolean[n];
        Queue<Integer> queue = new LinkedList<>();
        
        // Start BFS from room 0
        queue.offer(0);
        visited[0] = true;
        int count = 0;
        
        while (!queue.isEmpty()) {
            int curr = queue.poll();
            count++;
            
            for (int neighbor : graph.get(curr)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.offer(neighbor);
                }
            }
        }
        return count;
    }

    public static void main(String[] args) {
        int n = 5;
        int[][] hallways = {
            {0, 1},
            {1, 2},
            {3, 4}
        };
        
        int reachable = countReachableRooms(n, hallways);
        System.out.println("Reachable rooms from 0: " + reachable);
    }
}
