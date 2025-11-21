const campoFeedback = document.getElementById("campoFeedback")
const formPagamento = document.getElementById("formPagamento")

formPagamento.addEventListener("submit", (e) => {
    e.preventDefault()
    const valorEntrada = e.target.valorEntrada.value
    if (valorEntrada != "") {
        const pagamento = new Pagamento(valorEntrada)
        pagamento.calcularTroco()
        campoFeedback.innerText = pagamento.getMensagem()

    }

})

class Pagamento {
    #valor
    #troco = 0
    #minutos = 0
    constructor(valor) {
        this.#valor = valor
    }

    calcularTroco() {
        if (this.#valor == 3.0) {
            this.#troco = 0
            this.#minutos = 120
        } else if (this.#valor == 1.75) {
            this.#troco = 0
            this.#minutos = 60
        }
        else if (this.#valor == 1) {
            this.#troco = 0
            this.#minutos = 30
        }
        else if (this.#valor >= 2.75 && this.#valor < 3) {
            this.#troco = this.#valor - 2.75
            this.#minutos = 90
        } else if (this.#valor > 1.75 && this.#valor < 2.75) {
            this.#troco = this.#valor - 1.75
            this.#minutos = 60
        } else if (this.#valor > 1 && this.#valor < 1.75) {
            this.#troco = this.#valor - 1
            this.#minutos = 30
        } else if (this.#valor < 1) {
            this.#troco = this.#valor
            this.#minutos = 0.0
        }


    }
    getMensagem() {
        const formatoMonetario = new Intl.NumberFormat('pt-BR', {
            style: "currency",
            currency: "BRL"
        })


        if (this.#troco === 0) {
            return `Você pagou por ${this.#minutos} minutos de estacionamento.`

        } else {
            return `Você pagou por ${this.#minutos} de estacionamento e seu troco é de ${formatoMonetario.format(this.#troco)}.`
        }
    }
}