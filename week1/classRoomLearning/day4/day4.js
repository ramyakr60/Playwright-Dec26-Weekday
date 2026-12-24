//Scoping - Visiblity of the variables in the program
//Global scoped variables - variables declared outside of any function or block
//let and const are block scoped, so they are not accessible outside the block they are defined in.
//var will be accessible outside the block they are defined in, but it is not recommended to use var as it can lead to unexpected
// var is functional scoped variable
//block scoped variables - variables declared inside a block (if, for, while, etc.)

//interview question - what is the difference between var, let and const?
// var is functional scoped, let and const are block scoped
// var can be redeclared and updated, let can be updated but not redeclared, const cannot be updated or redeclared


//looping statements - for, while, do while - used to execute a block of code multiple times based on a condition
//for loop - used when the number of iterations is known example - dropdown menu
//while loop - used when the number of iterations is not known example - reading a file until end of file ex., pagination untill the next page is disabled
//do while loop - atleast oncne the loop is executed, used when the number of iterations is not known example - getting user input until valid input is received
//do while example - enter the ATM pin until the correct pin is entered, the loop will execute atleast once even if the condition is false

//jumping statements - break, continue - used to control the flow of the loop


/*Array - collection of similar data types, can be of any data type - number, string, boolean, object, etc.
Array is not fixed in size, it can grow and shrink dynamically, we can add and remove elements from an array
not primitive data type, it is a reference data type, it is an object, it is mutable, it is iterable, it is ordered, 
it is indexed, it is zero based index
Array methods - push, pop, shift, unshift, splice, slice, indexOf, lastIndexOf, includes, find, filter, map, reduce, forEach, etc.
push - add one or more elements to the end of the array
pop - remove the last element from the array
shift - remove the first element from the array 
unshift - add one or more elements to the beginning of the array
splice - add or remove elements from the array at a specific index
slice - return a shallow copy of a portion of the array into a new array object selected from start to end (end not included) where start and end represent the index of items in that array. The original array will not be modified.
indexOf - return the first index at which a given element can be found in the array, or -1 if it is not present
lastIndexOf - return the last index at which a given element can be found in the array, or -1 if it is not present
includes - determine whether an array includes a certain element, returning true or false as appropriate
find - return the value of the first element in the array that satisfies the provided testing function. Otherwise undefined is returned.
map - creates a new array populated with the results of calling a provided function on every element in the calling array
filter - creates a new array with all elements that pass the test implemented by the provided function
reduce - executes a reducer function (that you provide) on each element of the array, resulting in a single output value
forEach - executes a provided function once for each array element
*/

//Array
let array=[1,'Ramya','L123',true,2.5,null,undefined];

//accessing array elements using index
console.log("First element of the array is: "+array[5]);

//modifying array elements using index
array[5] = "null is modified to string element";
console.log("Modified element of the array is: "+array[5]);

//length of the array
console.log("Length of the array is: "+array.length);

//index of the array is not present return the value as undefined
console.log("Index of the array is not present return the value as undefined: "+array[10]);

//push - add one or more elements to the end of the array
array.push('New Element');
console.log("Array after push operation: "+array);

//pop - remove the last element from the array
array.pop();
console.log("Array after pop operation: "+array);

//jump statements
for (let i = 0; i < 10; ++i) {
    if (i===8) {
        break; //break statement will exit the loop when i is 5
    }
    else if (i===3) {
        continue; //continue statement will skip the current iteration when i is 3
    }
    else
    {
        console.log("Value of i is: "+i);
         //continue statement will skip the current iteration when i is not 5
    }
}


//looping
for (let i = 0; i < 3; ++i) {
    console.log("Value of i is: "+i);
}

let i=10
while(i<=20){
    console.log("Value of i is: "+i);
    i+=5;
}

do{
    console.log("Value of i is: "+i);
    i+=5;
}while(i<=30);




//Scoping
let globalVar = "I am a global variable";
function scope() {

if (globalVar==="I am a global variable") {

   
    var empName='Ramya'
    let empAge=25;
    const empSalary=50000;
    console.log("Name of the employee is: "+empName);
    console.log("Age of the employee is: "+empAge);
    console.log("Salary of the employee is: "+empSalary);
    console.log("Global variable is: "+globalVar);
}

console.log("Global variable is: "+globalVar);
console.log("Name of the employee is: "+empName);
// console.log("Age of the employee is: "+empAge); //ReferenceError: empAge is not defined
//  console.log("Salary of the employee is: "+empSalary);
}

scope();
// console.log("Name of the employee is: "+empName); //ReferenceError: empName is not defined



