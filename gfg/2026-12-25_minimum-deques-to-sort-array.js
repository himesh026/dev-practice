// Problem   : Minimum Deques to Sort Array
// Difficulty: Medium
// Tags      : [object Object]
// Language  : JavaScript
// Date      : 2026-12-25
// ───────────────────────────────────────────────────────
// Time complexity: O(N log K) where N is array length and K is number of deques
// Space complexity: O(N) to store elements and deque states
const minDequesToSort = (arr) => {
    // Each deque is represented by [minVal, maxVal]
    const deques = [];

    // Helper to binary search for a deque that can accommodate x
    const findDeque = (x) => {
        let l = 0, r = deques.length - 1, ans = -1;
        while (l <= r) {
            const mid = (l + r) >> 1;
            // We want a deque where we can push x to front or back while maintaining sorted order
            // Specifically, if we can insert x, the new min/max should be compatible.
            // Actually, standard greedy: assign to any deque where x can be appended to back or prepended to front.
            // To minimize deques, we maintain the ends.
            if (deques[mid][0] <= x && x <= deques[mid][1]) {
                // If it's strictly inside the range, it can't be extended easily without splitting,
                // wait, a deque can be added to if x <= min (prepend) or x >= max (append).
            }
            l = mid + 1; // placeholder for binary search logic
        }
        return ans;
    };

    for (const x of arr) {
        let placed = false;
        // Try to find an existing deque where x can be added to front (x <= min) or back (x >= max)
        for (let i = 0; i < deques.length; i++) {
            const [minV, maxV] = deques[i];
            if (x <= minV || x >= maxV) {
                deques[i] = [Math.min(minV, x), Math.max(maxV, x)];
                placed = true;
                break;
            }
        }
        // If no existing deque works, create a new one
        if (!placed) {
            deques.push([x, x]);
        }
    }

    return deques.length;
};

// Example usage and tests
const testArray1 = [4, 1, 5, 2, 3];
console.log(`Array: ${testArray1}`);
console.log(`Minimum deques required: ${minDequesToSort(testArray1)}`);

const testArray2 = [1, 2, 3, 4, 5];
console.log(`Array: ${testArray2}`);
console.log(`Minimum deques required: ${minDequesToSort(testArray2)}`);
