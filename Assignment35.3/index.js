let kiskaTable = +prompt("Apko konsa Table dekhana hai");
let kahaTak = +prompt("Apko khatak Table dekhana hai");
for (let y = 1; y <= kahaTak; y++) {
    let table = `<p>${kiskaTable} x ${y} = ${kiskaTable * y}</p>`;
    document.write(table);
}