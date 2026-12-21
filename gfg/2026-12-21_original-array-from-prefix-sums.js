// Problem   : Original Array from Prefix Sums
// Difficulty: Easy
// Tags      : [object Object]
// Language  : JavaScript
// Date      : 2026-12-21
// ───────────────────────────────────────────────────────
// Time complexity: O(n) where n is the number of elements
// Space complexity: O(n) to store and return the reconstructed array
const reconstructOriginalArray = (prefixSums) => {
    // Validate the input to ensure we have a valid array
    if (!Array.isArray(prefixSums) || prefixSums.length === 0) {
        return [];
    }

    // Initialize the result array with the same length
    const original = new Array(prefixSums.length);
    
    // The first element of the prefix sum is always the first element of the original array
    original[0] = prefixSums[0];

    // Iterate through the rest of the prefix sums to reconstruct the original elements
    for (let i = 1; i < prefixSums.length; i++) {
        // Current original element is the difference between current and previous prefix sum
        original[i] = prefixSums[i] - prefixSums[i - 1];
    }

    // Return the fully reconstructed original array
    return original;
};

// Helper function to verify the reconstruction process
const verifyReconstruction = (original, prefixSums) => {
    const reconstructed = reconstructOriginalArray(prefixSums);
    
    // Check if lengths match
    if (reconstructed.length !== original.length) {
        return false;
    }
    
    // Check if all elements match
    for (let i = 0; i < original.length; i++) {
        if (reconstructed[i] !== original[i]) {
            return false;
        }
    }
    
    return true;
};

// Example usage to demonstrate correctness
const samplePrefixSums = [1, 3, 6, 10, 15];
const expectedOriginal = [1, 2, 3, 4, 5];
const result = reconstructOriginalArray(samplePrefixSums);

console.log('Prefix Sums:', samplePrefixSums);
console.log('Original Array:', result);
console.log('Verification Passed:', verifyReconstruction(expectedOriginal, samplePrefixSums));
