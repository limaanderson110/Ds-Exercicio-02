$(document).ready(function() {

    if (!localStorage.clienteAutenticado) {
        alert("Acesso negado.");
        window.location.href = "login.html";
    }

    carregarContas();
});

// --------------------------------
// Lista contas no select
// --------------------------------
async function carregarContas() {
    let cliente = JSON.parse(localStorage.clienteAutenticado);

    let resp = await fetch(`http://54.233.183.126:8888/api/contas/cliente/${cliente.id}`);
    let lista = await resp.json();

    lista.forEach(conta => {
        $("#contas").append(`<option value="${conta.id}">${conta.numero}</option>`);
    });
}

// --------------------------------
// Efetuar operação
// --------------------------------
async function operar() {
    let conta = $("#contas").val();
    let tipo = $("#tipo").val();
    let valor = Number($("#valor").val());

    if (valor <= 0) {
        alert("Informe um valor válido!");
        return;
    }

    let lancamento = {
        valor: valor,
        tipo: tipo,
        idConta: conta
    };

    let resp = await fetch("http://54.233.183.126:8888/api/contas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lancamento)
    });

    if (resp.ok) {
        alert("Operação realizada!");
        $("#valor").val("");
    } else {
        alert("Saldo insuficiente para saque!");
    }
}