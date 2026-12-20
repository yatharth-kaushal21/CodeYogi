let kiskatable = +prompt("kiska table dkhna h");
let number = +prompt("reverse table kha tk dkhni h");
for (let z = number; z >= 1; z--) { let table = `<p>${kiskatable} x ${z} = ${kiskatable * z}</p>`;
    document.write(table);
}