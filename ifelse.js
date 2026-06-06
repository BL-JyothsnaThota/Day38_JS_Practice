// SECTION 3 - IF ELSE

// 1. Number → Word
let num = 3;
if (num === 1) console.log("One");
else if (num === 2) console.log("Two");
else console.log("Other");

// 2. Weekday
let day = 3;
let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
console.log(days[day - 1]);

// 3. Units
let value = 100;
if (value === 1) console.log("Unit");
else if (value === 10) console.log("Ten");
else if (value === 100) console.log("Hundred");

// 4. Arithmetic
let a = 5, b = 3, c = 2;
let results = [
    a + b * c,
    a % b + c,
    c + a / b,
    a * b + c
];
console.log("Max:", Math.max(...results));
console.log("Min:", Math.min(...results));