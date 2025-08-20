// 1. Клас LinkedList

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  append(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    current.next = newNode;
  }

  deleteItem(data) {
    if (!this.head) return;
    if (this.head.data === data) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;
    while (current.next && current.next.data !== data) {
      current = current.next;
    }
    if (current.next) {
      current.next = current.next.next;
    }
  }

  addNthElement(data, position) {
    const newNode = new Node(data);
    if (position < 0) return;
    let current = this.head;
    let index = 0;
    while (current && index < position) {
      current = current.next;
      index++;
    }
    if (!current) {
      console.log("X Позиція за межами списку");
      return;
    }
    newNode.next = current.next;
    current.next = newNode;
  }

  print() {
    let result = [];
    let current = this.head;
    while (current) {
      result.push(current.data);
      current = current.next;
    }
    console.log("LinkedList:", result.join(" -> "));
  }
}

// 2. Клас Колекція 

class MyCollection {
  constructor() {
    this.items = {};
    this.count = 0;
  }

  add(value) {
    this.count++;
    this.items[`*${this.count}*`] = value;
  }

  get(key) {
    return this.items[key];
  }

  getAll() {
    return this.items;
  }

  [Symbol.iterator]() {
    let index = 1;
    let count = this.count;
    let items = this.items;
    return {
      next() {
        if (index <= count) {
          let value = items[`*${index}*`];
          index++;
          return { value, done: false };
        } else {
          return { done: true };
        }
      }
    };
  }
}

// 3. Перевірка дужок 

function checkSequence(str, brackets = ["()", "[]", "{}", "<>"]) {
  const stack = [];
  const open = brackets.map(b => b[0]);
  const close = brackets.map(b => b[1]);
  for (let ch of str) {
    if (open.includes(ch)) {
      stack.push(ch);
    } else if (close.includes(ch)) {
      const last = stack.pop();
      const pair = last + ch;
      if (!brackets.includes(pair)) {
        return false;
      }
    }
  }
  return stack.length === 0;
}

// Тести

console.log("=== LinkedList Demo ===");
let list = new LinkedList();
list.append(1);
list.append(2);
list.append(3);
list.print();
list.deleteItem(2);
list.print();
list.addNthElement(5, 1);
list.print();

console.log("=== MyCollection Demo ===");
let coll = new MyCollection();
coll.add("first");
coll.add("second");
coll.add("third");
console.log(coll.getAll());
for (let val of coll) {
  console.log("Iterated:", val);
}

console.log("=== Bracket Checker Demo ===");
console.log(checkSequence("()(([]))"));
console.log(checkSequence("{][)"));
console.log(checkSequence("<{[()]}>"));
