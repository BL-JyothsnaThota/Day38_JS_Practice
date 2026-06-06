// SECTION 5 - LOOPS

// 1. Powers of 2
let n = 5;
for (let i = 0; i <= n; i++) {
    console.log(2 ** i);
}

// 2. Harmonic
let sum = 0;
for (let i = 1; i <= n; i++) {
    sum += 1 / i;
}
console.log("Harmonic:", sum);

// 3. Prime
let num = 7;
let isPrime = true;
for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) isPrime = false;
}
console.log(isPrime);

// 4. Prime range
for (let i = 10; i <= 20; i++) {
    let prime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) prime = false;
    }
    if (prime) console.log(i);
}

// 5. Factorial
let fact = 1;
for (let i = 1; i <= 5; i++) {
    fact *= i;
}
console.log("Factorial:", fact);

// 6. Prime factors
let x = 60;
for (let i = 2; i * i <= x; i++) {
    while (x % i === 0) {
        console.log(i);
        x /= i;
    }
}
if (x > 1) console.log(x);