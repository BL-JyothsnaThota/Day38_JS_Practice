// SECTION 4 - SWITCH

// 1. Number → Word
let num = 2;
switch (num) {
    case 1: console.log("One"); break;
    case 2: console.log("Two"); break;
    default: console.log("Invalid");
}

// 2. Weekday
let day = 1;
switch (day) {
    case 1: console.log("Sunday"); break;
    case 2: console.log("Monday"); break;
}

// 3. Units
let value = 100;
switch (value) {
    case 1: console.log("Unit"); break;
    case 10: console.log("Ten"); break;
    case 100: console.log("Hundred"); break;
}

// 4. Conversion
let choice = 1, val = 10;
switch (choice) {
    case 1: console.log(val * 12); break;
    case 2: console.log(val * 0.3048); break;
    case 3: console.log(val / 12); break;
    case 4: console.log(val / 0.3048); break;
}