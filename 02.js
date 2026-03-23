const prompt = require("prompt-sync")();

let peso = parseFloat(prompt("Digite seu peso "));
let altura = parseFloat(prompt("Digite sua altura "));

let imc = peso / (altura * altura);

if (imc < 18.5) {
  console.log("Você esta abaixo do peso, seu imc é de " + imc);
} 
else if (imc >= 18.5 && imc < 25) {
  console.log("Você esta com o peso normal, seu imc é de " + imc);
}
else if (imc >= 25 && imc < 30){
    console.log("Você esta acima do peso, seu imc é de " + imc);
}
else if (imc >= 30 && imc < 40){
    console.log("Você esta obeso, seu imc é de " + imc);
}
else{
    console.log("Você esta com obesidade grave, seu imc é de " + imc);
}