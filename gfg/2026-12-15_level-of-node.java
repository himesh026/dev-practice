// Problem   : Level of Node
// Difficulty: Medium
// Tags      : [object Object]
// Language  : Java
// Date      : 2026-12-15
// ───────────────────────────────────────────────────────
import java.util.*;

public class Solution {
    // Time complexity: O(V + E) where V is vertices and E is edges
    // Space complexity: O(V) for the queue and visited array

    static class Node {
        int data;
        Node left, right;
        Node(int item) {
            data = item;
            left = right = null;
        }
    }

    public static int getLevel(Node root, int target) {
        if (root == null) return 0;
        
        Queue<Node> queue = new LinkedList<>();
        queue.add(root);
        int level = 1; // Root is at level 1
        
        while (!queue.isEmpty()) {
            int size = queue.size();
            
            for (int i = 0; i < size; i++) {
                Node curr = queue.poll();
                
                // If target found, return current level
                if (curr.data == target) {
                    return level;
                }
                
                if (curr.left != null) queue.add(curr.left);
                if (curr.right != null) queue.add(curr.right);
            }
            level++; // Increment level after processing all nodes at current level
        }
        
        return 0; // Target not found
    }

    public static void main(String[] args) {
        // Constructing a sample binary tree
        Node root = new Node(1);
        root.left = new Node(2);
        root.right = new Node(3);
        root.left.left = new Node(4);
        root.left.right = new Node(5);

        int target = 5;
        int level = getLevel(root, target);
        
        System.out.println("Level of node " + target + " is: " + level);
    }
}
