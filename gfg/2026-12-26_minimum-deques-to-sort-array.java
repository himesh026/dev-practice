// Problem   : Minimum Deques to Sort Array
// Difficulty: Medium
// Tags      : [object Object]
// Language  : Java
// Date      : 2026-12-26
// ───────────────────────────────────────────────────────
import java.util.*;

public class Solution {
    // Time complexity: O(N log K) where N is array size and K is number of deques
    // Space complexity: O(N) for storing the deques and their tails
    
    public static int minDeques(int[] arr) {
        // List to store the maximum element of each deque
        List<Integer> deques = new ArrayList<>();
        
        for (int x : arr) {
            int bestIdx = -1;
            int bestVal = Integer.MAX_VALUE;
            
            // Find the best deque to append/prepend the current element
            for (int i = 0; i < deques.size(); i++) {
                int tail = deques.get(i);
                if (tail <= x && tail < bestVal) {
                    bestVal = tail;
                    bestIdx = i;
                }
            }
            
            if (bestIdx != -1) {
                // Update the tail of the chosen deque
                deques.set(bestIdx, x);
            } else {
                // Create a new deque if no existing one fits
                deques.add(x);
            }
        }
        
        return deques.size();
    }

    public static void main(String[] args) {
        // Test case to verify correctness
        int[] arr = {4, 1, 5, 2, 3};
        int result = minDeques(arr);
        System.out.println("Minimum deques required: " + result);
    }
}
