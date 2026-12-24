console.log("Hello Ramya!! Welcome to JS");

console.log("Step1");
setTimeout(() => {
    console.log("Step 2");
}, 2000);

console.log("Step3");

var email = "ramyakr60@gmail.com"; // Dynamic typing
console.log(email);
console.log(typeof email);

var ramya;
console.log(typeof ramya);

var test = null;
console.log(typeof test); // Historical JavaScript bug behaviour: object
console.log(test = 'true');

// BigInt
var number = 1234567899987653456789876n;
console.log(number);

// Number safe range: -(2^53 - 1) to (2^53 - 1)
var number = 123456789876543234567898765434567;
console.log(number);

// Symbol data type - unique identifier
var emp1 = Symbol("12");
var emp2 = Symbol("13");
console.log(emp1 === emp2);

// Variable declaration - var, let, const
let empSalary = 40000;
console.log(empSalary);

empSalary = 50000;
console.log(empSalary);

const pan = 345678;
console.log(pan);