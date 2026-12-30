# Problem   : Bridge and Torch
# Difficulty: Medium
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-30
# ───────────────────────────────────────────────────────
# Time complexity: O(N log N) due to sorting the person speeds
# Space complexity: O(N) to store the list of people
def solve_bridge_and_torch(times):
    # Sort times in ascending order for optimal pairing
    times.sort()
    n = len(times)
    total_time = 0
    
    # Handle base cases for few people
    if n == 0:
        return 0
    if n == 1:
        return times[0]
    if n == 2:
        return times[1]
    if n == 3:
        return times[0] + times[1] + times[2]
        
    # Simulate the greedy strategy for the rest
    while n > 3:
        # Option 1: Two fastest cross, fastest returns, two slowest cross, second fastest returns
        opt1 = times[1] + times[0] + times[n-1] + times[1]
        
        # Option 2: Fastest and slowest cross, fastest returns, fastest and second slowest cross, fastest returns
        opt2 = times[n-1] + times[0] + times[n-2] + times[0]
        
        # Add the minimum of the two strategies
        total_time += min(opt1, opt2)
        n -= 2 # Two people successfully moved across
        
    # Finish remaining 3 people
    if n == 3:
        total_time += times[0] + times[1] + times[2]
    # Finish remaining 2 people
    elif n == 2:
        total_time += times[1]
    # Finish remaining 1 person
    elif n == 1:
        total_time += times[0]
        
    return total_time

if __name__ == "__main__":
    # Example usage with 4 people having crossing times 1, 2, 5, 10
    example_times = [1, 2, 5, 10]
    min_time = solve_bridge_and_torch(example_times)
    print(f"Minimum time to cross: {min_time}")
