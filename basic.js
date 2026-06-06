// SECTION 1 - REPL (Random + Basic)

// 1. Single Digit
let singleDigit = Math.floor(Math.random() * 10);
console.log("Single Digit:", singleDigit);

// 2. Dice
let dice = Math.floor(Math.random() * 6) + 1;
console.log("Dice:", dice);

// 3. Add two dice
let d1 = Math.floor(Math.random() * 6) + 1;
let d2 = Math.floor(Math.random() * 6) + 1;
console.log("Sum of Dice:", d1 + d2);

// 4. 5 Random 2-digit numbers
let sum = 0;
for (let i = 0; i < 5; i++) {
    let num = Math.floor(Math.random() * 90) + 10;
    console.log(num);
    sum += num;
}
console.log("Sum:", sum);
console.log("Average:", sum / 5);

// 5. Unit Conversion
let inches = 42;
console.log("42 inches in feet:", inches / 12);

let areaFeet = 60 * 40;
let areaMeter = areaFeet * 0.092903;
console.log("Plot in meters:", areaMeter);

let acres = (areaMeter * 25) / 4047;
console.log("25 plots in acres:", acres);