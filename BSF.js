// Create a node. It should have a attribute for the data it stores and its left and right children

class Node {
    constructor(data) {
        this.data = data;
        this.left = left;
        this.right = right;
    }


}

class Tree {
    constructor(array) {
        const sortedArray = [...new Set(array)].sort((a, b) => a - b);
        
        this.root = this.buildTree(array);
    }

    buildTree(array) {

        if (array.length === 0) {
            return 0;
        }

        const middle = Math.floor(array.length) / 2;

        const root = new Node(sortedArray[middle]);

        root.left = this.buildTree(array.splice(0, middle));
        root.right = this.buildTree(array.splice(middle + 1));

        return root;
    }

    includes(value) {

        let current = this.root;

        while (current != null) {
            if (current.data === value) {
                return true;
            }

            if (value < current.data) {
                current = current.left;
            } else {
                current = current.right;
            }

            
        }
        return false;
    }

    insert(value) {
        if (this.root === null) {
            let temp = new Node(value);
        }
        
        let current = this.root;

        while (current != null) {
            if (value < current.data && current.left != null) {
                current = current.left;
            } else if (value > current.data && current.right != null){
                current = current.right
            } else {
                break;
            }
        }
        if (value < current.data) {
            current.left = temp;

        } else {
            current.right = temp
        }

    }
}