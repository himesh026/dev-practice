# Problem   : Shortest Cycle
# Difficulty: Hard
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-09
# ───────────────────────────────────────────────────────
# Time complexity: O(N * (N + M))
# Space complexity: O(N + M)
import sys
from collections import deque

def shortest_cycle(n, edges):
    # Build adjacency list
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    
    # Pigeonhole principle: if N > 120, and degrees are >= 2, 
    # a cycle of length <= 3 always exists.
    # However, standard BFS from each node handles any graph correctly.
    
    min_length = float('inf')
    
    for i in range(n):
        # BFS to find the shortest cycle containing node i
        dist = [-1] * n
        parent = [-1] * n
        dist[i] = 0
        queue = deque([i])
        
        while queue:
            curr = queue.popleft()
            
            for neighbor in adj[curr]:
                if dist[neighbor] == -1:
                    dist[neighbor] = dist[curr] + 1
                    parent[neighbor] = curr
                    queue.append(neighbor)
                elif parent[curr] != neighbor and parent[neighbor] != curr:
                    # Found a back edge, cycle detected
                    cycle_len = dist[curr] + dist[neighbor] + 1
                    if cycle_len < min_length:
                        min_length = cycle_len
                        
    return min_length if min_length != float('inf') else -1

def solve():
    # Example usage
    n = 7
    edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 2], [1, 5]]
    result = shortest_cycle(n, edges)
    print(f"Shortest cycle length: {result}")

if __name__ == "__main__":
    solve()
