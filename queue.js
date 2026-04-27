// Author: @rhmunna143

// input
// 23, 36, 27, 42, 29, 30, 31, 32, 33, 34

//process
class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(element) {
    this.items.push(element);
  }

  dequeue() {
    if (this.isEmpty()) {
      return "Underflow";
    }

    return this.items.shift();
  }

  front() {
    if (this.isEmpty()) {
      return "No elements in Queue";
    }

    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  printQueue() {
    let str = "";
    for (let i = 0; i < this.items.length; i++) {
      str += this.items[i] + ", ";
    }
    return str.slice(0, -2);
  }
}

const queue = new Queue();

// enqueue elements`
queue.enqueue(23);
queue.enqueue(36);
queue.enqueue(27);
queue.enqueue(42);
queue.enqueue(29);
queue.enqueue(30);
queue.enqueue(31);
queue.enqueue(32);
queue.enqueue(33);
queue.enqueue(34);

// print the queue
console.log(queue.printQueue());

// front element
console.log(queue.front());

// dequeue elements
queue.dequeue();
queue.dequeue();

// is the queue empty?
console.log(queue.isEmpty());

// print the queue after dequeue
console.log(queue.printQueue());

// front element after dequeue
console.log(queue.front());

// output
// 23, 36, 27, 42, 29, 30, 31, 32, 33, 34
