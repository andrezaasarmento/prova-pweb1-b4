const form = document.querySelector("#form")
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const telefone = document.querySelector("#number");
const data = document.querySelector("#data");
const tamanho = document.querySelector("#tamanho");
const termos = document.querySelector("#checkbox");
const enviar = document.querySelector("#enviar");
const aviso = document.querySelector("#aviso")

form.addEventListener("submit", (evento) => {
    evento.preventDefault()

    if(nome.value.trim("") === ""){
        aviso.textContent = "Informe seu nome."
    } else if (!email.value.includes("@") && !email.value.includes(".")) {
        aviso.textContent = "Informe um e-mail válido."
    } else if (telefone.value !== 11) {
        aviso.textContent = "Informe um telefone válido."
    } else if (data.value === "") {
        aviso.textContent = "Você deve ser maior de 16 anos."
    } else if (tamanho.value === "") {
        aviso.textContent = "Você deve escolher um tamanho."
    } else if (!termos.checked) {
        aviso.textContent = "Você deve aceitar os termos."
    } else {
        aviso.textContent = "Inscrição realizada com sucesso."
    }
})
