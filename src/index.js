const anoDeNascimento = document.getElementById("input");
const anoAtual = new Date().getFullYear()
const botao = document.getElementById("botao");
const p = document.getElementById("mensagem");

botao.addEventListener("click", function (event) { calcular(anoDeNascimento) })

function calcular(a) {

    a = Number(a.value)

    if (a < 1900 || a == NaN || a > anoAtual) {
        p.innerText = "Escreva uma idade valida"
        p.style.color = "#df0808"
    }
    else if (a > 1900 && a <= anoAtual) {
        let idade = anoAtual - a
        p.innerText = `Você tem ${idade} anos`
        p.style.color = "white"
    }
}
