
// EXERCÍCIO 1 - Verificador de idade

let idade = 17;

if (idade >= 18) {
    console.log("Maior de idade");
} else {
    console.log("Menor de idade");
}


// EXERCÍCIO 2 - Contagem com for

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// EXERCÍCIO 3 - Percorrendo uma lista com forEach

let tecnologias = ["HTML", "CSS", "JavaScript", "Git"];

tecnologias.forEach(function(item) {
    console.log(item);
});


// EXERCÍCIO 4 - Trocar texto de um título

const titulo = document.querySelector("#titulo");
const botaoTexto = document.querySelector("#botaoTexto");

botaoTexto.addEventListener("click", function() {
    titulo.textContent = "Texto alterado com JavaScript!";
});


// EXERCÍCIO 5 - Alternar classe CSS

const caixa = document.querySelector("#caixa");
const botaoClasse = document.querySelector("#botaoClasse");

botaoClasse.addEventListener("click", function() {
    caixa.classList.toggle("ativa");
});


// EXERCÍCIO 6 - Ler valor de um input

const texto = document.querySelector("#texto");
const botaoInput = document.querySelector("#botaoInput");
const resultadoInput = document.querySelector("#resultadoInput");

botaoInput.addEventListener("click", function() {
    resultadoInput.textContent = texto.value;
});


// EXERCÍCIO 7 - Validação de idade

const inputIdade = document.querySelector("#idade");
const verificarIdade = document.querySelector("#verificarIdade");
const resultadoIdade = document.querySelector("#resultadoIdade");

verificarIdade.addEventListener("click", function() {
    let valor = Number(inputIdade.value);

    if (inputIdade.value === "" || valor < 0) {
        resultadoIdade.textContent = "Digite uma idade válida";
    } else if (valor >= 18) {
        resultadoIdade.textContent = "Acesso liberado";
    } else {
        resultadoIdade.textContent = "Acesso negado";
    }
});


// EXERCÍCIO 8 - Adicionar novo item

const listaSimples = document.querySelector("#listaSimples");
const adicionarItem = document.querySelector("#adicionarItem");

adicionarItem.addEventListener("click", function() {
    const li = document.createElement("li");

    li.textContent = "Novo item";

    listaSimples.appendChild(li);
});


// EXERCÍCIO 9 - Adicionar e remover itens

const novaTarefa = document.querySelector("#novaTarefa");
const adicionarTarefa = document.querySelector("#adicionarTarefa");
const listaTarefas = document.querySelector("#listaTarefas");

adicionarTarefa.addEventListener("click", function() {
    if (novaTarefa.value.trim() === "") {
        return;
    }

    const li = document.createElement("li");

    li.textContent = novaTarefa.value;

    li.addEventListener("click", function() {
        li.remove();
    });

    listaTarefas.appendChild(li);

    novaTarefa.value = "";
});


// EXERCÍCIO 10 - Formulário sem recarregar a página

const formulario = document.querySelector("#formulario");
const nome = document.querySelector("#nome");
const mensagem = document.querySelector("#mensagem");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    mensagem.textContent = "Formulário enviado! Olá, " + nome.value;
});
