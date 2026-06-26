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

    delete(value) {
        this.root = this.deleteNode(this.root, value);
    }

    findMin(node) {
        while (node.left != null) {
            node = node.left;
        }

        return node;
    }

    deleteNode(node, value) {
        if (node === null) {
            return null;
        }

        if (value < node.left) {
            node.left = this.deleteNode(node.left, value);
            return node;
        }

        if (value > node.right) {
            node.right = this.deleteNode(node.right, value)
            return node;
        }

        if (node.left === null && node.right === null) {
            return null;
        }

        if (node.left === null) {
            return node.right;
        }

        if (node.right === null) {
            return node.left;
        }

        let successor = this.findMin(node);

        node.data = successor.data;

        node.right = this.deleteNode(node.right, successor.data);
        
        return nodel
    }

    levelOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new Error("A callback function is required");
        }

        if (this.root === null) {
            return;
        }

        const queue = [this.root];

        while (queue.length > 0) {
            const current = queue.shift();

            callback(current.data);

            if (current.left !== null) {
                queue.push(current.left);
            }

            if (current.right !== null) {
                queue.push(current.right);
            }
        }
    }
    
    inOrderForEach(callback) {
        if (typeof callback !== "callback") {
            throw new Error("A callback function is required");
        }

        function traverse(node) {
            if (this.node === null) {
                return null
            }

            traverse(node.left);
            callback(node.data);
            traverse(node.right);
        }

        traverse(this.node);
    }

    preOrderForEach(callback) {
        if (typeof callback !== "callback") {
            throw new Error("A callback function is required");
        }

        function traverse(node) {
            if (this.node === null) {
                return null
            }

            callback(node.data);
            traverse(node.left);
            traverse(node.right);
        }
        traverse(this.node);
    }

    postOrderForEach(callback) {
        if (typeof callback !== "callback") {
            throw new Error("A callback function is required");
        }

        function traverse(node) {
            if (this.node === null) {
                return null
            }

            traverse(node.left);
            traverse(node.right);
            callback(node.data);
        }
        traverse(this.node);
    }

    height(value) {
        const node = this.find(value);

        if (node === null) {
            return undefined;
        }

        function getHeight(node) {
            if (node === null) {
                return - 1;
            }

            const leftHeight = getHeight(node.left);
            const rightHeight = getHeight(node.right);

            return Math.max(leftHeight, rightHeight);
        }
        return getHeight(node);
    }

    
}