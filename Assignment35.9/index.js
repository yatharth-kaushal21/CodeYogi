let Count = +prompt("How Many Even Number?");
let Total = 0;
for (let E = 1; E <= Count; E++) {
    let even = 2 * E;
    Total += even;
}
document.write(`<p>Total: ${Total}</p>`)