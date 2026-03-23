const prompt = require("prompt-sync")();

let preco = parseFloat(prompt("Digite o preço do produto: "));
let opcao = prompt("Escolha a forma de pagamento:\n" + "1 - Débito (10% de desconto)\n" + "2 - Pix/Dinheiro (15% de desconto)\n" + "3 - 2x (sem juros)\n" + "4 - 3x ou mais (10% de juros)\n"
);

let total;

switch (opcao) {
    case "1":
        total = preco * 0.9;
        console.log("Pagamento no débito: 10% de desconto");
        break;

    case "2":
        total = preco * 0.85;
        console.log("Pagamento no Pix/Dinheiro: 15% de desconto");
        break;

    case "3":
        total = preco;
        console.log("Pagamento em 2x: sem juros");
        break;

    case "4":
        total = preco * 1.10;
        console.log("Pagamento em 3x ou mais: 10% de juros");
        break;

    default:
        console.log("Opção inválida");
        total = preco;
}

console.log("Total a pagar: R$ " + total);