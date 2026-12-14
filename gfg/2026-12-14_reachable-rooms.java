// Problem   : Reachable Rooms
// Difficulty: Hard
// Tags      : [object Object]
// Language  : Java
// Date      : 2026-12-14
// ───────────────────────────────────────────────────────
// Time complexity: O(V + E) where V is rooms and E is doors
// Space complexity: O(V + E) for adjacency list and visited set
import java.util.*;

public class Solution {
    public static int countReachableRooms(int n, int[][] doors) {
        // Build adjacency list for the rooms
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            adj.add(new ArrayList<>());
        }
        for (int[] door : doors) {
            adj.get(door[0]).add(door[1]);
            adj.get(door[1]).add(door[0]);
        }
        
        // BFS to find all reachable rooms from room 0
        boolean[] visited = new boolean[n];
        Queue<Integer> queue = new LinkedList<>();
        queue.offer(0);
        visited[0] = true;
        int count = 0;
        
        while (!queue.isEmpty()) {
            int curr = queue.poll();
            count++;
            
            for (int neighbor : adj.get(curr)) {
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
        int[][] doors = {
            {0, 1},
            {1, 2},
            {3, 4}
        };
        
        int reachable = countReachableRooms(n, doors);
        System.out.println("Reachable rooms: " + reachable);
    }
}
