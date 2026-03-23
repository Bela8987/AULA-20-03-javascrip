const prompt = require("prompt-sync")();

let nota1 = parseInt(prompt("Digite sua primeira nota "));
let nota2 = parseInt(prompt("Digite sua segunda nota "));
let nota3 = parseInt(prompt("Digite sua terceira nota "));

let media = (nota1 + nota2 + nota3) / 3;

if(media > 7){
    console.log("Você passou de sementre!! Parabéns!!")
    console.log("Sua nota foi: " + media )
}
else if (media <= 7 && media >= 5){
    console.log("Você esta de recuperação!!")
    console.log("Sua nota foi: " + media )
}
else{
    console.log("Você esta reprovado!!")
    console.log("Sua nota foi: " + media )
}