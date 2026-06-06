// SECTION 7 - FUNCTIONS

// 1. Temperature
function convert(choice, temp) {
    if (choice === 1) return (temp * 9/5) + 32;
    else return (temp - 32) * 5/9;
}
console.log(convert(1, 25));

// 2. Palindrome
function isPalindrome(num) {
    return num == num.toString().split('').reverse().join('');
}
console.log(isPalindrome(121));

// 3. Prime + Palindrome
function isPrime(n) {
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return n > 1;
}

function palindrome(n) {
    return Number(n.toString().split('').reverse().join(''));
}

let num = 11;
if (isPrime(num)) {
    let pal = palindrome(num);
    console.log("Palindrome:", pal);
    console.log("Is Palindrome Prime:", isPrime(pal));
}