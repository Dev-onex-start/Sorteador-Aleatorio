const sorteador = document.querySelector(".input-container");
const sortButton = document.querySelector("button");
const inputResult = document.querySelector(".input-sort");

function generateNumber(){
    const min = Math.ceil(document.querySelector(".input-min").value)
    const max = Math.floor(document.querySelector(".input-max").value)

    const result = Math.floor(Math.random() * (max - min + 1)) + min;
    
    inputResult.value = result


}

sortButton.addEventListener("click", generateNumber)


/*function getRandomIntInclusive(min, max) {
  min = Math.ceil(min); // Arredonda o mínimo para o próximo inteiro para cima
  max = Math.floor(max); // Arredonda o máximo para o próximo inteiro para baixo
  return Math.floor(Math.random() * (max - min + 1)) + min; // Fórmula para incluir os limites
}

// Exemplo de uso:
const numeroSorteado = getRandomIntInclusive(1, 10); // Gera um número entre 1 e 10 (inclusive)
console.log(numeroSorteado); // Exibe o número sorteado no console*/


