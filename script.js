// ===================================
// CAPITURANDO ELEMENTOS DO HTML
//====================================

// Pegamos o formulário pelo ID
const form = document.getElementById("formCadastro") 

// Pegamos o campo de input onde o usuário digita o nome
const inputNome= document.getElementById("nome") 

// Pegamos a lista onde os ítens serão exibidos
const listaAlunos= document.getElementById("listaAlunos") 

// ==================================
// VÁRIAVEIS DE CONTROLE
// ==================================

// Array que vai armazenar os dados (nosso "banco de dados")
let alunos = [];

// Váriavel para saber se estamos editando alguém
// null = não está editando
let indiceEdicao = null;

// ================================
// EVENTOS DE ENVIO DO FORMULÁRIO
//=================================

form.addEventListener("submit", function (event) {
    // Impede que a página recarregue
    event.preventDefault();

    // Pegamos o valor digitado e removemos espaços extras
    const nomeDigitado = inputNome.value.trim();


// ================================
//  VALIDAÇÃO
// ================================

// Se estiver vazio, mostra alerta e para o código
 if (nomeDigitado === "") {
    alert("Digite um nome válido")
    return;
 }

 // ===============================
 //  CREATE ou UPDATE
 // ===============================

 // Se NÃO estamos editando -> CREATE
 if (indiceEdicao === null) {
    // Adiciona o nome Array
    alunos.push(nomeDigitado);
 }  else {
    // Se estamos editando -> UPDATE

    // Substitui o valor antigo pelo novo
    alunos[indiceEdicao] = nomeDigitado;

    // Reseta o modo de edição
    indiceEdicao = null;
 }

 // Limpa o campo após salvar 
 inputNome.value = "";

 // Atualizar a lista na tela
 renderizarLista();
});

// =============================
//  FUNÇÃO: LISTAR (READ)
// =============================

function renderizarLista() {
    // Limpa a lista antes de redesenhar
    listaAlunos.innerHTML = "";

    // Percorrer o Array de pessoas
    alunos.forEach(function (aluno, indice) {
        //Para cada item, adicionamos um elemento na lista 
        listaAlunos.innerHTML += `
    <li>
        
        <!-- Mostrar o nome -->
        <span>${aluno}</span>

        <!-- Botões de ação -->
        <div class= "acoes"

            <!-- Botões de editar -->
            <button onclick= "editarAluno(${indice})">
                Editar
                </button>

            <!-- Botão de excluir-->
            <button onclick="excluirAluno(${indice})">
                Excluir
                </button>

        </div>

    </li>
    `;
    });
}


// ============================
//  FUNÇÃO: EDITAR (UPDATE)
// ============================

    function editarAluno(indice) {
        // Colocar o nome sekecionado dentro do input 
        inputNome.value = alunos[indice];

        // Guarda o índice para saber qual ítem será atualizando
        indiceEdicao = indice;
    }


// ============================
//  FUNÇÃO: EXCLUIR (DELETE)
// ============================

function excluirAluno(indice) {
    // Remove 1 ítem do array a partir do índice
    alunos.splice(indice, 1);

    // Atualizar a lista na tela
    renderizarLista();
}