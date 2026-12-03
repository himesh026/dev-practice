# Problem   : M-Coloring Problem
# Difficulty: Medium
# Tags      : [object Object]
# Language  : Python
# Date      : 2026-12-03
# ───────────────────────────────────────────────────────
# Time complexity: O(M^V), where V is the number of vertices and M is the number of colors
# Space complexity: O(V) for the recursion stack and color storage

def is_safe(node, graph, color, c):
    # Check if any adjacent node has the same color
    for i in range(len(graph)):
        if graph[node][i] == 1 and color[i] == c:
            return False
    return True

def graph_color_util(graph, m, color, node):
    # Base case: if all vertices are assigned a color then return True
    if node == len(graph):
        return True

    # Try different colors from 1 to m for the current vertex
    for c in range(1, m + 1):
        if is_safe(node, graph, color, c):
            color[node] = c
            
            # Recur to assign colors to the rest of the vertices
            if graph_color_util(graph, m, color, node + 1):
                return True
                
            # If assigning color c doesn't lead to a solution, remove it
            color[node] = 0

    return False

def graph_coloring(graph, m):
    # Initialize all vertices with 0 (no color assigned)
    v = len(graph)
    color = [0] * v
    
    # Start coloring from the first vertex (index 0)
    if graph_color_util(graph, m, color, 0) == False:
        return False, []
    
    return True, color

# Example usage to verify correctness
if __name__ == "__main__":
    # Example graph represented as an adjacency matrix
    # 4 vertices, forming a square with one diagonal
    sample_graph = [
        [0, 1, 1, 1],
        [1, 0, 1, 0],
        [1, 1, 0, 1],
        [1, 0, 1, 0]
    ]
    
    # Number of colors available
    m_colors = 3
    
    success, assigned_colors = graph_coloring(sample_graph, m_colors)
    if success:
        print("Solution exists. Assigned colors:", assigned_colors)
    else:
        print("No solution exists with", m_colors, "colors.")
