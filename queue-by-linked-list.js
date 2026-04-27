// Author: @rhmunna143

// TODO: implement queue using linked list

// inputs:
// 23, 36, 27, 42, 29, 30, 31, 32, 33, 34

// process:

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedListQueue {
  constructor() {
    this.front = null;
    this.rear = null;
    this.size = 0;
  }

  enqueue(value) {
    const newNode = new Node(value);
    if (this.isEmpty()) {
      this.front = newNode;
      this.rear = newNode;
    } else {
      this.rear.next = newNode;
      this.rear = newNode;
    }
    this.size++;
  }

  dequeue() {
    if (this.isEmpty()) {
      return "Underflow";
    }
    const value = this.front.value;
    this.front = this.front.next;
    this.size--;
    if (this.isEmpty()) {
      this.rear = null;
    }
    return value;
  }

  peek() {
    if (this.isEmpty()) {
      return "No elements in Queue";
    }
    return this.front.value;
  }

  isEmpty() {
    return this.size === 0;
  }

  printQueue() {
    let current = this.front;
    let str = "";
    while (current) {
      str += current.value + ", ";
      current = current.next;
    }
    return str.slice(0, -2);
  }
}

const queue = new LinkedListQueue();

// enqueue elements
queue.enqueue(23);
queue.enqueue(36);
queue.enqueue(27);
queue.enqueue(42);
queue.enqueue(29);

// print the queue
console.log(queue.printQueue());

// front element
console.log(queue.peek());
// dequeue elements
queue.dequeue();
queue.dequeue();

// print the queue after dequeue
console.log(queue.printQueue());

// size of the queue
console.log(queue.size);

// front element after dequeue
console.log(queue.peek());

// Outputs:
// 23, 36, 27, 42, 29
// 23
// 27, 42, 29
// 3
// 27
