// SECTION 2 - CONDITIONS

// 1. Min & Max
let nums = [];
for (let i = 0; i < 5; i++) {
    nums[i] = Math.floor(Math.random() * 900) + 100;
}
console.log(nums);
console.log("Min:", Math.min(...nums));
console.log("Max:", Math.max(...nums));

// 2. Date Range
let day = 15, month = 4;
let inRange =
    (month === 3 && day >= 20) ||
    (month === 4 || month === 5) ||
    (month === 6 && day <= 20);
console.log("In Range:", inRange);

// 3. Leap Year
let year = 2024;
let leap =
    (year % 4 === 0 && year % 100 !== 0) ||
    year % 400 === 0;
console.log("Leap Year:", leap);

// 4. Coin Flip
console.log(Math.random() < 0.5 ? "Heads" : "Tails");