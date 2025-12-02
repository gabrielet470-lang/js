let nota1 = 7.5
if (nota1 >= 6) {
    console.log(`Aprovado`);
}

console.log(`--------------------`);

let nota2 = 5
if (nota2 >= 6) {
    console.log(`Aprovado`);
} else {
    console.log(`Reprovado`);
}

console.log(`---------------------`);

let nota3 = 9

if (nota3 >= 9) {
    console.log(`Parabéns, Aprovado!`);
} else if (nota3 >= 7) {
    console.log(`Aprovado`);
} else if (nota3 >= 6.5) {
    console.log(`Aprovado pelo conselho`);
} else {
    console.log(`reprovado`);
}

console.log(`------------------------`);

let nota4 = 6;
let Faltas = 3;

if (nota4 >= 6) {
    console.log( Faltas <= 4 ? `aprovado` : `reprovado por faltas`);
} else {
    console.log(`reprovado por nota`);
}