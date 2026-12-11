let kiskaTable = prompt("konse number ka table chahiye?");

for (let i = 1; i <= 10; i += 1) {
    let table =
        `<p>
     ${kiskaTable} x ${i} = ${kiskaTable * i}</p>`;
    document.write(table);
}