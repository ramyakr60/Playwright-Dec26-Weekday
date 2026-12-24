let a = 5;
let b = -9;
let c = 0;

function numberType(num) {
    if (num > 0) {
        console.log("The provided number is Positive");
        return "The provided number is Positive";
    } else if (num < 0) {
        console.log("The provided number is Negative");
        return "The provided number is Negative";
    } else {
        console.log("The provided number is Zero");
        return "The provided number is Zero";
    }
}

numberType(a);
numberType(b);
numberType(c);