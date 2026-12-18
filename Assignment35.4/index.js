let kiskaNumber = +prompt("Konsa ginti kha tak dekhana hai");
for (let z = 1; z <= kiskaNumber; z++) {
    let y = kiskaNumber - z + 1;

    let Number = `<p>${y}</p>`;
    document.write(Number);
}