# Problem   : Total Point Counts from Intervals
# Difficulty: Easy
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-22
# ───────────────────────────────────────────────────────
# Time complexity: O(N log N) where N is the number of intervals
# Space complexity: O(N) for storing and merging intervals
def count_total_points(intervals):
    """
    Calculates the total number of unique integer points covered by a list of intervals.
    Each interval is represented as a tuple or list [start, end] (inclusive).
    """
    # Handle empty input gracefully
    if not intervals:
        return 0

    # Sort intervals based on their starting points
    sorted_intervals = sorted(intervals, key=lambda x: x[0])

    # Initialize merged intervals list with the first interval
    merged = [sorted_intervals[0]]

    # Iterate through the remaining intervals to merge overlapping ones
    for current in sorted_intervals[1:]:
        prev_start, prev_end = merged[-1]
        curr_start, curr_end = current

        # If current interval overlaps or is adjacent to the previous one
        if curr_start <= prev_end + 1:
            # Merge them by updating the end of the previous interval
            merged[-1][1] = max(prev_end, curr_end)
        else:
            # No overlap, add current interval as a new distinct block
            merged.append(current)

    # Calculate total point count from all merged intervals
    total_points = 0
    for start, end in merged:
        # Inclusive count: end - start + 1
        total_points += (end - start + 1)

    return total_points


def main():
    # Example 1: Disjoint and overlapping intervals
    sample_intervals_1 = [[1, 5], [3, 7], [10, 12]]
    result_1 = count_total_points(sample_intervals_1)
    print(f"Intervals: {sample_intervals_1} -> Total Points: {result_1}")

    # Example 2: Adjacent intervals that should merge
    sample_intervals_2 = [[1, 3], [4, 6], [10, 15]]
    result_2 = count_total_points(sample_intervals_2)
    print(f"Intervals: {sample_intervals_2} -> Total Points: {result_2}")

    # Example 3: Fully nested intervals
    sample_intervals_3 = [[1, 10], [2, 5], [6, 8]]
    result_3 = count_total_points(sample_intervals_3)
    print(f"Intervals: {sample_intervals_3} -> Total Points: {result_3}")


if __name__ == "__main__":
    main()
