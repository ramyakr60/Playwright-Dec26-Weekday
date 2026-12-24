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



