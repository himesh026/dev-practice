# Problem   : Graph Diameter
# Difficulty: Medium
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-11
# ───────────────────────────────────────────────────────
# Time complexity: O(V + E) where V is vertices and E is edges
# Space complexity: O(V + E) for adjacency list and BFS queues
from collections import deque

def get_farthest_node(adj, start_node):
    # Standard BFS to find the farthest node and its distance from start
    distances = {start_node: 0}
    queue = deque([start_node])
    farthest_node = start_node
    max_dist = 0
    
    while queue:
        curr = queue.popleft()
        for neighbor, weight in adj[curr]:
            if neighbor not in distances:
                distances[neighbor] = distances[curr] + weight
                queue.append(neighbor)
                if distances[neighbor] > max_dist:
                    max_dist = distances[neighbor]
                    farthest_node = neighbor
                    
    return farthest_node, max_dist

def graph_diameter(n, edges):
    # Build adjacency list for the graph (handling weighted/unweighted)
    adj = {i: [] for i in range(n)}
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
        
    if not n or not adj[0]:
        return 0
        
    # First BFS from an arbitrary node (0) to find one endpoint of the diameter
    endpoint1, _ = get_farthest_node(adj, 0)
    
    # Second BFS from the first endpoint to find the actual diameter length
    _, diameter = get_farthest_node(adj, endpoint1)
    
    return diameter

if __name__ == "__main__":
    # Example tree graph with weighted edges representing (u, v, weight)
    num_vertices = 5
    graph_edges = [
        (0, 1, 3),
        (1, 2, 2),
        (1, 3, 4),
        (3, 4, 1
