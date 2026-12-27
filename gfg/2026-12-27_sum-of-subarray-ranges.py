# Problem   : Sum of Subarray Ranges
# Difficulty: Medium
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-27
# ───────────────────────────────────────────────────────
# Time complexity: O(N) where N is the length of the array
# Space complexity: O(N) using monotonic stacks
def subArrayRanges(nums: list[int]) -> int:
    # Helper to calculate the sum of minimums of all subarrays
    def sumSubarrayMins(arr: list[int]) -> int:
        n = len(arr)
        left = [-1] * n
        right = [n] * n
        stack = []
        for i in range(n):
            while stack and arr[stack[-1]] >= arr[i]:
                stack.pop()
            if stack:
                left[i] = stack[-1]
            stack.append(i)
        stack = []
        for i in range(n - 1, -1, -1):
            while stack and arr[stack[-1]] > arr[i]:
                stack.pop()
            if stack:
                right[i] = stack[-1]
            stack.append(i)
        res = 0
        for i in range(n):
            res += arr[i] * (i - left[i]) * (right[i] - i)
        return res

    # Helper to calculate the sum of maximums of all subarrays
    def sumSubarrayMaxs(arr: list[int]) -> int:
        n = len(arr)
        left = [-1] * n
        right = [n] * n
        stack = []
        for i in range(n):
            while stack and arr[stack[-1]] <= arr[i]:
                stack.pop()
            if stack:
                left[i] = stack[-1]
            stack.append(i)
        stack = []
        for i in range(n - 1, -1, -1):
            while stack and arr[stack[-1]] < arr[i]:
                stack.pop()
            if stack:
                right[i] = stack[-1]
            stack.append(i)
        res = 0
        for i in range(n):
            res += arr[i] * (i - left[i]) * (right[i] - i)
        return res

    # The sum of ranges is the sum of maxs minus the sum of mins
    return sumSubarrayMaxs(nums) - sumSubarrayMins(nums)

if __name__ == "__main__":
    test_nums = [1, 2, 3]
    result = subArrayRanges(test_nums)
    print(f"Array: {test_nums}")
    print(f"Sum of Subarray Ranges: {result}")
