let text = "Deepakkumar";

if (2 === 2) {
  let text = "Anusha";
  console.log(text);
}

console.log(text);

abc(); // valid
// common function
function abc() {
  let a = 10;
  return a;
}

//b(); // invalid
// function expression
// function keyword => own context (this)
// ()=>{} keyword => not have its own context
let b = function () {};
let b1 = () => {};

class Human {
  student = "deepak";
  running() {
    // interval
    // setInterval(() => {
    //   console.log(this.student, " is running.");
    // }, 1000);
  }
}

let human = new Human();
human.running();

//IIFE
(function () {})();
(() => {})();

// closures
function parent(endPoint = 10) {
  let count = 0;
  function next() {
    if (count === endPoint) {
      count = 0;
    }
    console.log(count++);
  }
  function prev() {
    if (count === 0) {
      count = endPoint;
    }
    console.log(count--);
  }
  return {
    next,
    prev,
  };
}

let counter = parent(20);
counter.next(); //0
counter.next(); //1
counter.next(); //2
counter.next(); //3
counter.prev(); //4
counter.prev(); //3
console.clear();

setTimeout(() => {
  console.log("hye");
}, 0);
div(10, 0)
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  });
console.log("hi");

console.log("hello");

async function div(a, b) {
  if (b === 0) {
    return Promise.reject(`Can't divide by zero`);
  } else {
    return Promise.resolve(a / b);
  }
}

// pending =>
// fulfilled =>
// rejected =>

let element = document.querySelector("h1");
let button = document.querySelector("#btn");
button.addEventListener("click", () => {
  element.innerHTML = "Hello";
  console.log("click");
});

// document.querySelectorAll();
// document.getElementById();
// document.getElementsByClassName();
// document.getElementsByTagName();
