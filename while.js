// SECTION 6 - WHILE

// 1. Powers till 256
let i = 0;
while (2 ** i <= 256) {
    console.log(2 ** i);
    i++;
}

// 2. Magic Number (simulate)
let low = 1, high = 100;
while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    console.log("Check:", mid);
    break; // simulation
}

// 3. Flip till 11 wins
let head = 0, tail = 0;
while (head < 11 && tail < 11) {
    Math.random() < 0.5 ? head++ : tail++;
}
console.log("Heads:", head, "Tails:", tail);

// 4. Gambler
let money = 100, bets = 0, wins = 0;
while (money > 0 && money < 200) {
    bets++;
    if (Math.random() < 0.5) {
        money++;
        wins++;
    } else {
        money--;
    }
}
console.log("Final:", money, "Bets:", bets, "Wins:", wins);