let count = +prompt("How many Odd numbers")

let total = 0;

for (let i = 1; i <= count; i++) {
    let oddNumber = 2 * i - 1;
    total += oddNumber;
}
document.write(`<p>Total: ${total}</p>`)