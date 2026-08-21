const button = document.querySelector("button")

const preco = document.getElementById("preco")
const quantidade = document.getElementById("quantidade")
const dinheiro = document.getElementById("dinheiro")

const paragrafoResultado = document.getElementById("resultado")

button.addEventListener("click", calcularTroco)


function calcularTroco() {

    const precoProduto = preco.valueAsNumber
    const quantidadeComprada = quantidade.valueAsNumber
    const dinheiroRecebido = dinheiro.valueAsNumber


    
    if (preco.value === "" || quantidade.value === "" || dinheiro.value === "") {

        alert("Digite todos os valores!")
        return

    }


    
    if (precoProduto < 0 || quantidadeComprada < 0 || dinheiroRecebido < 0) {

        alert("Digite valores válidos!")
        return

    }


    
    const valorTotal = precoProduto * quantidadeComprada


    // Verifica se o dinheiro é suficiente
    if (dinheiroRecebido >= valorTotal) {

        const troco = dinheiroRecebido - valorTotal

        paragrafoResultado.textContent =
            `TROCO = R$ ${troco.toFixed(2)}`

    } else {

        const falta = valorTotal - dinheiroRecebido

        paragrafoResultado.textContent =
            `DINHEIRO INSUFICIENTE. FALTAM R$ ${falta.toFixed(2)} REAIS`

    }

}