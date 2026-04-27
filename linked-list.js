// Author: @rhmunna143
// inputs
// 23 36 27 42 29 30 31 32 33 34

// TODO : Implement a queue using linked list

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

const linkedListQueue = new LinkedListQueue();

// enqueue elements
linkedListQueue.enqueue(23);
linkedListQueue.enqueue(36);
linkedListQueue.enqueue(27);
linkedListQueue.enqueue(42);
linkedListQueue.enqueue(29);
linkedListQueue.enqueue(30);
linkedListQueue.enqueue(31);
linkedListQueue.enqueue(32);
linkedListQueue.enqueue(33);
linkedListQueue.enqueue(34);

// print the queue
console.log(linkedListQueue.printQueue());

// size of the queue
console.log(linkedListQueue.size);

// front element
console.log(linkedListQueue.peek());

// dequeue elements
linkedListQueue.dequeue();
linkedListQueue.dequeue();

// print the queue after dequeue
console.log(linkedListQueue.printQueue());

// front element after dequeue
console.log(linkedListQueue.peek());

// is the queue empty?
console.log(linkedListQueue.isEmpty());

// size of the queue after dequeue
console.log(linkedListQueue.size);

// output
// 23, 36, 27, 42, 29, 30, 31, 32, 33, 34