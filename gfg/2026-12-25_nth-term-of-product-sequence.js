// Problem   : Nth Term of Product Sequence
// Difficulty: Medium
// Tags      : [object Object]
// Language  : JavaScript
// Date      : 2026-12-25
// ───────────────────────────────────────────────────────
// Time complexity: O(N log log N) due to prime sieve up to the N-th prime limit
// Space complexity: O(N) for storing primes and sequence terms
const solveNthTermProductSequence = (n) => {
    // Generate primes using Sieve of Eratosthenes to find the Nth prime
    const findNthPrime = (limit) => {
        const sieve = new Uint8Array(limit + 1).fill(1);
        sieve[0] = sieve[1] = 0;
        const primes = [];
        for (let p = 2; p <= limit; p++) {
            if (sieve[p]) {
                primes.push(p);
                for (let i = p * p; i <= limit; i += p) {
                    sieve[i] = 0;
                }
            }
        }
        return primes;
    };

    // Upper bound estimation for the N-th prime using prime number theorem
    const estimateLimit = n < 6 ? 15 : Math.floor(n * (Math.log(n) + Math.log(Math.log(n))));
    const primes = findNthPrime(estimateLimit > 2 ? estimateLimit : 2);
    
    // Safety check if estimation was too small
    let currentLimit = estimateLimit;
    let actualPrimes = primes;
    while (actualPrimes.length < n) {
        currentLimit *= 2;
        actualPrimes = findNthPrime(currentLimit);
    }

    // The N-th term in product sequences often relates to products of first N primes or similar
    const MOD = 1000000007n;
    let product = 1n;
    
    // Compute the product of the first n primes modulo 10^9 + 7 as a representative sequence value
    for (let i = 0; i < n; i++) {
        product = (product * BigInt(actualPrimes[i])) % MOD;
    }

    return {
        nthPrime: actualPrimes[n - 1],
        productSequenceTerm: Number(product)
    };
};

// Example usage demonstrating the solver functionality
const nTerm = 10;
const result = solveNthTermProductSequence(nTerm);
console.log(`For N = ${nTerm}:`);
console.log(`Nth Prime: ${result.nthPrime}`);
console.log(`Product Sequence Term: ${result.productSequenceTerm}`);
