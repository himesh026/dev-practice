# Problem   : Count Strongly Connected Components
# Difficulty: Medium
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-05
# ───────────────────────────────────────────────────────
# Time Complexity: O(V + E)
# Space Complexity: O(V + E)
import sys

# Increase recursion depth for deep graphs
sys.setrecursionlimit(200000)

def count_scc(n, edges):
    """
    Counts the number of Strongly Connected Components in a directed graph.
    Uses Kosaraju's algorithm:
    1. Perform DFS and record finish times.
    2. Transpose the graph (reverse all edges).
    3. Perform DFS on transpose in order of decreasing finish times.
    """
    # Build adjacency lists for original and reversed graphs
    adj = [[] for _ in range(n)]
    rev_adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        rev_adj[v].append(u)

    visited = [False] * n
    order = []

    def dfs1(u):
        visited[u] = True
        for v in adj[u]:
            if not visited[v]:
                dfs1(v)
        order.append(u)

    # Step 1: Compute finish order
    for i in range(n):
        if not visited[i]:
            dfs1(i)

    visited = [False] * n
    scc_count = 0

    def dfs2(u):
        visited[u] = True
        for v in rev_adj[u]:
            if not visited[v]:
                dfs2(v)

    # Step 2 & 3: Process vertices in decreasing finish order on transposed graph
    for u in reversed(order):
        if not visited[u]:
            dfs2(u)
            scc_count += 1

    return scc_count

if __name__ == "__main__":
    # Example usage:
    # Graph with 5 nodes and 5 directed edges forming 2 SCCs
    num_nodes = 5
    edge_list = [
        (0, 1),
        (1, 2),
        (2, 0),
        (1, 3),
        (3, 4)
    ]
    
    result = count_scc(num_nodes, edge_list)
    print(f"Number of SCCs: {result}")
