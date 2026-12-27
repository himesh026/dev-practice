// Problem   : Sum of Subarray Ranges
// Difficulty: Medium
// Tags      : [object Object]
// Language  : Java
// Date      : 2026-12-27
// ───────────────────────────────────────────────────────
import java.util.Stack;
public class Solution {
// Time complexity: O(N) where N is the length of the array
// Space complexity: O(N) for the stack storage
    public long subArrayRanges(int[] nums) {
        return sumSubarrayMaxs(nums) - sumSubarrayMins(nums);
    }
    private long sumSubarrayMins(int[] A) {
        int n = A.length;
        long res = 0;
        Stack<Integer> s = new Stack<>();
        for (int i = 0; i <= n; i++) {
            while (!s.isEmpty() && (i == n || A[s.peek()] >= A[i])) {
                int mid = s.pop();
                int left = s.isEmpty() ? -1 : s.peek();
                int right = i;
                res += (long) A[mid] * (mid - left) * (right - mid);
            }
            s.push(i);
        }
        return res;
    }
    private long sumSubarrayMaxs(int[] A) {
        int n = A.length;
        long res = 0;
        Stack<Integer> s = new Stack<>();
        for (int i = 0; i <= n; i++) {
            while (!s.isEmpty() && (i == n || A[s.peek()] <= A[i])) {
                int mid = s.pop();
                int left = s.isEmpty() ? -1 : s.peek();
                int right = i;
                res += (long) A[mid] * (mid - left) * (right - mid);
            }
            s.push(i);
        }
        return res;
    }
    public static void main(String[] args) {
        Solution sol = new Solution();
        int[] nums = {1, 2, 3};
        long result = sol.subArrayRanges(nums);
        System.out.println("Result: " + result);
    }
}
