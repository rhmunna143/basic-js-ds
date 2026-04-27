// Author: @rhmunna143

// inputs
// 1, 2,3,5,56,767,8,9

// process

// TODO: implement stack data structure
// TODO: implement push, pop, peek, isEmpty, size functions
// TODO: test the stack implementation with the given inputs

stack = [];

function push(item) {
  stack.push(item);
}

function pop() {
  return stack.pop();
}

function peek() {
  return stack[stack.length - 1];
}

function isEmpty() {
  return stack.length === 0;
}

function size() {
  return stack.length;
}

// Outputs:
// 1, 2,3,5,56,767,8,9

// Testing the stack implementation
// Pushing items onto the stack
push(1);
push(2);
push(3);
push(5);
push(56);
push(767);
push(8);
push(9);

// Peeking the top item
console.log(peek()); // Output: 9

// Popping items from the stack
console.log(pop()); // Output: 9
console.log(pop()); // Output: 8

// Checking if the stack is empty
console.log(isEmpty()); // Output: false
// Checking the size of the stack
console.log(size()); // Output: 6
