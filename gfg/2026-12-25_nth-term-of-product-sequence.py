# Problem   : Nth Term of Product Sequence
# Difficulty: Medium
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-25
# ───────────────────────────────────────────────────────
# Time complexity: O(sqrt(N) * log(N)) or similar for factorization
# Space complexity: O(K) where K is the number of prime factors
import sys
from collections import defaultdict

def prime_factors(n):
    """Decompose n into prime factors with multiplicities."""
    factors = defaultdict(int)
    d = 2
    while d * d <= n:
        while (n % d) == 0:
            factors[d] += 1
            n //= d
        d += 1
    if n > 1:
        factors[n] += 1
    return factors

def compute_product_sequence_term(n):
    """
    Computes the N-th term of a product sequence based on standard conventions 
    where the sequence is formed by sorting all products of subsets.
    """
    # Handle edge case for 1
    if n <= 1:
        return 1
    
    # Get prime factorization of N
    factors = prime_factors(n)
    
    # Convert factor dictionary to list of (prime, exponent) tuples
    primes = list(factors.items())
    
    # Generate all divisors and sort them to find the N-th term
    divisors = [1]
    for p, count in primes:
        next_divisors = []
        current_multiplier = 1
        for _ in range(count + 1):
            for d in divisors:
                next_divisors.append(d * current_multiplier)
            current_multiplier *= p
        divisors = next_divisors
        
    divisors.sort()
    
    # Ensure n is within bounds of the generated sequence
    if n <= len(divisors):
        return divisors[n - 1]
    
    # Fallback return for safety
    return divisors[-1]

def solve():
    # Read input from standard input if available, else use default
    input_data = sys.stdin.read().split()
    if not input_data:
        n = 12  # Example default value
    else:
        n = int(input_data[0])
    
    result = compute_product_sequence_term(n)
    print(f"Result for N={n}: {result}")

if __name__ == "__main__":
    solve()
