# Problem   : Longest Common Substring
# Difficulty: Medium
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-20
# ───────────────────────────────────────────────────────
# Time complexity: O(N * M) where N and M are lengths of the strings
# Space complexity: O(N * M) for the dynamic programming table
import sys

def longest_common_substring(s1: str, s2: str) -> str:
    """Finds the longest common substring between two strings."""
    n, m = len(s1), len(s2)
    
    # DP table to store lengths of longest common suffixes
    # dp[i][j] is the length of LCS of s1 ending at i-1 and s2 ending at j-1
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    
    max_len = 0
    end_index = 0
    
    # Fill the DP table iteratively
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if s1[i - 1] == s2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
                
                # Track the maximum length and the ending position in s1
                if dp[i][j] > max_len:
                    max_len = dp[i][j]
                    end_index = i
            else:
                dp[i][j] = 0
                
    # Extract the longest common substring using tracked indices
    start_index = end_index - max_len
    return s1[start_index:end_index]


def solve_from_stdin():
    """Reads input from standard input and prints the result."""
    input_data = sys.stdin.read().split()
    if len(input_data) >= 2:
        string1 = input_data[0]
        string2 = input_data[1]
        result = longest_common_substring(string1, string2)
        print(result)


if __name__ == "__main__":
    # Example usage demonstration
    test_str1 = "abcdef"
    test_str2 = "zbcdf"
    
    common_sub = longest_common_substring(test_str1, test_str2)
    print(f"String 1: {test_str1}")
    print(f"String 2: {test_str2}")
    print(f"Longest Common Substring: {common_sub}")
