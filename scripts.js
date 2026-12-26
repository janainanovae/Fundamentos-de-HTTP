// ======================================================================
// Endpoint do CrudCrud: gere o seu em https://crudcrud.com e cole abaixo,
// sem barra no final, seguido de /clientes. Exemplo:
//   https://crudcrud.com/api/0123456789abcdef0123456789abcdef/clientes
// (o endpoint gratuito expira em 24 horas)
// ======================================================================
const API_URL = "https://crudcrud.com/api/COLE_SEU_ID_AQUI/clientes";

const endpointConfigurado = !API_URL.includes("COLE_SEU_ID_AQUI");

// Elementos da página
const formulario = document.getElementById("form-cliente");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const botaoCadastrar = document.getElementById("botao-cadastrar");
const mensagemStatus = document.getElementById("status");
const listaClientes = document.getElementById("lista-clientes");

// Lista de clientes em memória (espelho do que está na API)
let clientes = [];

// ---------- Mensagens e renderização ----------

function mostrarStatus(texto, ehErro) {
    mensagemStatus.textContent = texto;
    mensagemStatus.classList.toggle("erro", Boolean(ehErro));
}

// Desenha a lista na tela. Usa textContent (e não innerHTML) para que o que vem da API nunca seja interpretado como HTML.
function renderizarClientes() {
    listaClientes.innerHTML = "";

    if (clientes.length === 0) {
        const vazio = document.createElement("li");
        vazio.className = "vazio";
        vazio.textContent = "Nenhum cliente cadastrado.";
        listaClientes.appendChild(vazio);
        return;
    }

    clientes.forEach(function (cliente) {
        const item = document.createElement("li");
        item.className = "cliente";

        const dados = document.createElement("div");
        dados.className = "dados";

        const nome = document.createElement("strong");
        nome.textContent = cliente.nome;

        const email = document.createElement("span");
        email.textContent = cliente.email;

        dados.appendChild(nome);
        dados.appendChild(email);

        const botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.className = "excluir";
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.addEventListener("click", function () {
            excluirCliente(cliente._id);
        });

        item.appendChild(dados);
        item.appendChild(botaoExcluir);
        listaClientes.appendChild(item);
    });
}

// ---------- Requisições à API (Fetch) ----------

// GET: busca todos os clientes
async function carregarClientes() {
    try {
        mostrarStatus("Carregando clientes...");

        const resposta = await fetch(API_URL);
        if (!resposta.ok) {
            throw new Error("A API respondeu com o status " + resposta.status);
        }

        clientes = await resposta.json();
        console.log("Clientes recebidos da API:", clientes);

        renderizarClientes();
        mostrarStatus("");
    } catch (erro) {
        console.log("Erro ao carregar clientes:", erro);
        mostrarStatus("Não foi possível carregar os clientes. Confira o endpoint do CrudCrud.", true);
    }
}

// POST: cadastra um novo cliente
async function cadastrarCliente(nome, email) {
    const resposta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: nome, email: email })
    });

    if (!resposta.ok) {
        throw new Error("A API respondeu com o status " + resposta.status);
    }

    // O CrudCrud devolve o cliente criado, já com o _id gerado
    const criado = await resposta.json();
    console.log("Cliente cadastrado:", criado);

    clientes.push(criado);
    renderizarClientes();
}

// DELETE: remove o cliente pelo _id
async function excluirCliente(id) {
    try {
        const resposta = await fetch(API_URL + "/" + id, { method: "DELETE" });
        if (!resposta.ok) {
            throw new Error("A API respondeu com o status " + resposta.status);
        }

        console.log("Cliente excluído:", id);

        clientes = clientes.filter(function (cliente) {
            return cliente._id !== id;
        });
        renderizarClientes();
        mostrarStatus("");
    } catch (erro) {
        console.log("Erro ao excluir cliente:", erro);
        mostrarStatus("Não foi possível excluir o cliente.", true);
    }
}

// ---------- Eventos ----------

formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault(); // evita recarregar a página

    if (!endpointConfigurado) {
        mostrarStatus("Configure o endpoint do CrudCrud na constante API_URL (scripts.js).", true);
        return;
    }

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();

    if (nome === "" || email === "") {
        mostrarStatus("Preencha o nome e o e-mail.", true);
        return;
    }

    botaoCadastrar.disabled = true; // evita cadastrar duas vezes com cliques repetidos
    try {
        await cadastrarCliente(nome, email);
        formulario.reset();
        mostrarStatus("");
        campoNome.focus();
    } catch (erro) {
        console.log("Erro ao cadastrar cliente:", erro);
        mostrarStatus("Não foi possível cadastrar o cliente.", true);
    } finally {
        botaoCadastrar.disabled = false;
    }
});

// ---------- Início ----------

if (endpointConfigurado) {
    carregarClientes();
} else {
    renderizarClientes();
    mostrarStatus("Configure o endpoint do CrudCrud na constante API_URL (scripts.js).", true);
}
