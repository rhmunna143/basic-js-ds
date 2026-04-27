// Author: @rhmunna143

// TODO: implement stack using linked list
// inputs:
// 1, 2,3,5,56,767,8,9

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedListStack {
  constructor() {
    this.top = null;
    this.size = 0;
  }

  push(value) {
    const newNode = new Node(value);
    newNode.next = this.top;
    this.top = newNode;
    this.size++;
  }

  pop() {
    if (this.isEmpty()) {
      return "Underflow";
    }

    const value = this.top.value;
    this.top = this.top.next;
    this.size--;
    return value;
  }

  peek() {
    if (this.isEmpty()) {
      return "No elements in Stack";
    }

    return this.top.value;
  }

  isEmpty() {
    return this.size === 0;
  }

  printStack() {
    let current = this.top;
    let str = "";

    while (current) {
      str += current.value + ", ";
      current = current.next;
    }

    return str.slice(0, -2);
  }
}

const stack = new LinkedListStack();
// pushing items onto the stack
stack.push(1);
stack.push(2);
stack.push(3);
stack.push(5);
stack.push(56);
stack.push(767);
stack.push(8);
stack.push(9);

// peeking the top item

console.log(stack.peek()); // Output: 9
// popping items from the stack
console.log(stack.pop()); // Output: 9
console.log(stack.pop()); // Output: 8
// checking if the stack is empty
console.log(stack.isEmpty());
// checking the size of the stack
console.log(stack.size);
// printing the stack
console.log(stack.printStack());

// Outputs:
// 1, 2,3,5,56,767,8,9
