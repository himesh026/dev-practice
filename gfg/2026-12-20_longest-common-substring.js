// Problem   : Longest Common Substring
// Difficulty: Medium
// Tags      : [object Object]
// Language  : JavaScript
// Date      : 2026-12-20
// ───────────────────────────────────────────────────────
// Time complexity: O(M * N) where M and N are lengths of the strings
// Space complexity: O(M * N) for the dynamic programming table
const longestCommonSubstring = (str1, str2) => {
    const m = str1.length;
    const n = str2.length;
    
    // Create a 2D DP array initialized to 0
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    
    let maxLength = 0;
    let endIndex = 0;
    
    // Fill the DP table iteratively
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            // Check if characters match
            if (str1[i - 1] === str2[j - 1]) {
                // Increment length from previous diagonal
                dp[i][j] = dp[i - 1][j - 1] + 1;
                
                // Track the maximum length and end position in str1
                if (dp[i][j] > maxLength) {
                    maxLength = dp[i][j];
                    endIndex = i;
                }
            } else {
                // Reset to 0 on mismatch
                dp[i][j] = 0;
            }
        }
    }
    
    // Extract the longest common substring using the end index
    return str1.substring(endIndex - maxLength, endIndex);
};

// Example usage to verify correctness
const main = () => {
    const stringA = "ABABC";
    const stringB = "BABCA";
    
    const result = longestCommonSubstring(stringA, stringB);
    console.log(`String A: ${stringA}`);
    console.log(`String B: ${stringB}`);
    console.log(`Longest Common Substring: ${result}`);
};

main();
