let a = 4;
let b = 5;

function isOddOrEven(num) {
    if (num % 2 === 0) {
        console.log("The provided number is Even");
        return "The provided number is Even";
    } else {
        console.log("The provided number is Odd");
        return "The provided number is Odd";
    }
}

isOddOrEven(a);
isOddOrEven(b);