$(document).ready(function() {

    if (!localStorage.clienteAutenticado) {
        alert("Acesso negado.");
        window.location.href = "login.html";
    }

    carregarContas();
});

// ------------------------------
// LISTAR CONTAS
// ------------------------------
async function carregarContas() {
    let cliente = JSON.parse(localStorage.clienteAutenticado);

    let resposta = await fetch(`http://54.233.183.126:8888/api/contas/cliente/${cliente.id}`);
    let contas = await resposta.json();

    let tabela = "";

    contas.forEach(c => {
        tabela += `
            <tr>
                <td>${c.numero}</td>
                <td>R$ ${c.saldo.toFixed(2)}</td>
            </tr>`;
    });

    $("#lista-contas").html(tabela);
}

// ------------------------------
// GERAR NÚMERO DE CONTA
// ------------------------------
async function gerarNumeroConta(nome) {
    const letras = nome.substring(0, 2).toUpperCase();
    let numeroOK = false;
    let numeroFinal = "";

    while (!numeroOK) {
        const num = Math.floor(Math.random() * 999999).toString().padStart(6, '0');
        const numero = `${letras}-${num}`;

        let resposta = await fetch(
            `http://54.233.183.126:8888/api/contas/exists?numero=${numero}`
        );

        const existe = await resposta.text();

        if (existe === "false") {
            numeroFinal = numero;
            numeroOK = true;
        }
    }

    return numeroFinal;
}

// ------------------------------
// CRIAR CONTA
// ------------------------------
async function criarConta() {
    let cliente = JSON.parse(localStorage.clienteAutenticado);

    let numero = await gerarNumeroConta(cliente.nome);

    let novaConta = {
        numero: numero,
        saldo: 0,
        idCliente: cliente.id
    };

    await fetch("http://54.233.183.126:8888/api/contas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novaConta)
    });

    alert("Conta criada com sucesso!");
    carregarContas();
}