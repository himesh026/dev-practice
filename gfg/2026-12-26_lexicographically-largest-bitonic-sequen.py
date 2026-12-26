# Problem   : Lexicographically Largest Bitonic Sequence
# Difficulty: Easy
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-26
# ───────────────────────────────────────────────────────
# Time complexity: O(N^2) where N is the length of the input sequence
# Space complexity: O(N) for storing DP tables and the resulting sequence
def lexicographically_largest_bitonic(arr):
    n = len(arr)
    if n == 0:
        return []
    
    # inc[i] stores the length of the longest increasing subsequence ending at i
    inc = [1] * n
    inc_prev = [-1] * n
    for i in range(n):
        for j in range(i):
            if arr[j] > arr[i] and inc[j] + 1 > inc[i]:
                inc[i] = inc[j] + 1
                inc_prev[i] = j
                
    # dec[i] stores the length of the longest decreasing subsequence starting at i
    dec = [1] * n
    dec_next = [-1] * n
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            if arr[j] > arr[i] and dec[j] + 1 > dec[i]:
                dec[i] = dec[j] + 1
                dec_next[i] = j

    best_len = 0
    best_peak = -1
    
    # Find the peak element that yields the longest bitonic sequence
    for i in range(n):
        length = inc[i] + dec[i] - 1
        if length > best_len:
            best_len = length
            best_peak = i
            
    # Reconstruct the increasing part of the sequence backwards from peak
    left_part = []
    curr = best_peak
    while curr != -1:
        left_part.append(arr[curr])
        curr = inc_prev[curr]
    left_part.reverse()
    
    # Reconstruct the decreasing part of the sequence forwards from peak
    right_part = []
    curr = dec_next[best_peak]
    while curr != -1:
        right_part.append(arr[curr])
        curr = dec_next[curr]
        
    return left_part + right_part

if __name__ == "__main__":
    sample_data = [1, 11, 2, 10, 4, 5, 2, 1]
    result = lexicographically_largest_bitonic(sample_data)
    print("Input:", sample_data)
    print("Bitonic Sequence:", result)
