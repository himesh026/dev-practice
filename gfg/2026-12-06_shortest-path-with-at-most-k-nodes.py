# Problem   : Shortest Path with at most k Nodes
# Difficulty: Medium
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-06
# ───────────────────────────────────────────────────────
# Time Complexity: O(k * (V + E)) where V is vertices, E is edges
# Space Complexity: O(V)
import sys
from collections import deque

def shortest_path_with_k_nodes(n, edges, start, end, k):
    """
    Finds the shortest path from start to end using at most k nodes.
    Uses Breadth-First Search (BFS) state tracking (node, count).
    """
    # Adjacency list representation
    graph = {i: [] for i in range(n)}
    for u, v, w in edges:
        graph[u].append((v, w))
        
    # Queue stores tuples of (current_node, current_distance, nodes_visited_count)
    queue = deque([(start, 0, 1)])
    
    # Distance dictionary to keep track of minimum cost to reach (node, count)
    min_dist = {}
    shortest = float('inf')
    
    while queue:
        curr, dist, count = queue.popleft()
        
        # If we reached the destination, update the shortest path
        if curr == end:
            shortest = min(shortest, dist)
            continue
            
        # If node count exceeds k, we cannot make further valid moves
        if count >= k:
            continue
            
        for neighbor, weight in graph[curr]:
            next_dist = dist + weight
            next_count = count + 1
            state = (neighbor, next_count)
            
            # Pruning: if we found a strictly better or equal way to this state, skip
            if state in min_dist and min_dist[state] <= next_dist:
                continue
                
            min_dist[state] = next_dist
            queue.append((neighbor, next_dist, next_count))
            
    return shortest if shortest != float('inf') else -1

if __name__ == "__main__":
    # Example graph setup
    num_nodes = 4
    edge_list = [
        (0, 1, 1),
        (1, 2, 2),
        (0, 2, 5),
        (2, 3, 1),
        (1, 3, 10)
    ]
    start_node = 0
    end_node = 3
    max_nodes = 4
    
    result = shortest_path_with_k_nodes(num_nodes, edge_list, start_node, end_node, max_nodes)
    print(f"Shortest path cost: {result}")
