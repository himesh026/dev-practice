# Problem   : Longest Equal Subarray with K Increments
# Difficulty: Medium
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-24
# ───────────────────────────────────────────────────────
# Time Complexity: O(N), where N is the length of the array
# Space Complexity: O(N) to store indices and frequency counts
from collections import defaultdict

def longestEqualSubarray(nums: list[int], k: int) -> int:
    """Finds the longest subarray where all elements can be made equal with at most k increments.
    
    This is equivalent to finding the maximum frequency of any element in a sliding window
    such that (window_length - max_frequency) <= k.
    """
    # Group the indices of identical numbers to easily process segments
    pos_map = defaultdict(list)
    for i, num in enumerate(nums):
        pos_map[num].append(i)
    
    max_len = 0
    
    # Iterate over the index lists for each distinct number
    for indices in pos_map.values():
        left = 0
        # Use a sliding window over the occurrence indices
        for right in range(len(indices)):
            # Total elements in the subarray of the current number from `left` to `right`
            window_size = right - left + 1
            # Number of identical elements present in this window
            count = window_size
            # Elements that are NOT the target number in this range of original array
            # indices[right] - indices[left] + 1 is the span in the original array
            span = indices[right] - indices[left] + 1
            cost = span - count
            
            # If cost exceeds k, shrink the window from the left
            while cost > k:
                left += 1
                span = indices[right] - indices[left] + 1
                count = right - left + 1
                cost = span - count
            
            # Update the maximum length of equal elements found so far
            max_len = max(max_len, count)
            
    return max_len

if __name__ == "__main__":
    test_nums = [1, 3, 2, 3, 1, 3]
    test_k = 3
    result = longestEqualSubarray(test_nums, test_k)
    print(f"Array: {test_nums}, K: {test_k}")
    print(f"Longest equal subarray length: {result}")
    
    # Additional test case
    test_nums_2 = [1, 1, 2, 2, 1, 1]
    test_k_2 = 2
    result_2 = longestEqualSubarray(test_nums_2, test_k_2)
    print(f"Array: {test_nums_2}, K: {test_k_2}")
    print(f"Longest equal subarray length: {result_2}")
