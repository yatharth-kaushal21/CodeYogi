let kiskaTable = +prompt("Apko kiska table se uske 1. chote table dekhana hai");
for (let x = 1; x <= 10; x++) {
    let table = `<p> ${kiskaTable - 1} x ${x} = ${(kiskaTable - 1) * x}</p>`;
    document.write(table);
}
