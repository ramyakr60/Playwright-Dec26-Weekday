let x = 5;
let y = 4;

console.log("Addition=", x + y);
console.log("Subtraction=", x - y);
console.log("Multiplication=", x * y);
console.log("Division=", x / y);
console.log("Modules=", x % y);

// Operators

let a = 2;

console.log(a += 2); // a = a + 2
console.log(a -= 2);
console.log(a *= 2);
console.log(a /= 2);

// Conditional operators (<, >, >=, <=, !=, ==, ===)

// == Loose equality: performs type conversion
// === Strict equality: compares value and datatype

console.log(1 == '1');
console.log(1 === '1');
console.log(null === undefined);
console.log(null == undefined);

// Logical operators: AND &&, OR ||, NOT !

// Unary operators: pre-increment ++i, post-increment i++,
// pre-decrement --i, post-decrement i--

let b = 4;

console.log("Pre increment", ++b);
console.log("Post increment", b++);
console.log("Post incremented value", b);

console.log(--b);
console.log(b--);

// Function - reusable block of code

// Conditional statements: if-else, while, do-while, for loop