let age = +prompt("Apni age batao. Tumhe mummy kasam hai, jhoot mat bolna. ");

if (age >= 18 && age < 70) {
    let formula = "Ek chamach petrol mein aadha chamach uranium daalo aur gulabi hone tak bhuno. Uske baad...";
    document.write(formula);
}
if (age < 18) {
    let warning = "Beta, missile se khelne ki umr mein nuclear bomb ke sapne dekh rahe ho!";
    document.write(warning);
}
if (age >= 70) {
    let warningOldman = "Miya ek paavon kabr mein hai, bomb banane ko rehne hi do!";
    document.write(warningOldman);
}