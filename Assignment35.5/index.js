let kiskaTable = +prompt("kiska table dkhna hai");
let table = +prompt("Reverse table kha tk dkhna hai");
for (let z = table; z >= 1; z--) { let table = `<p>${kiskaTable} x ${z} = ${kiskaTable * z}</p>`;
    document.write(table);
}