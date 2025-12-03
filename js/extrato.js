$(document).ready(function() {

    if (!localStorage.clienteAutenticado) {
        alert("Acesso negado.");
        window.location.href = "login.html";
    }

    carregarContas();
});

// -----------------------------------
async function carregarContas() {
    let cliente = JSON.parse(localStorage.clienteAutenticado);

    let resp = await fetch(`http://54.233.183.126:8888/api/contas/cliente/${cliente.id}`);
    let lista = await resp.json();

    lista.forEach(conta => {
        $("#contas").append(`<option value="${conta.id}">${conta.numero}</option>`);
    });
}

// -----------------------------------
async function consultar() {
    let id = $("#contas").val();

    let resp = await fetch(`http://54.233.183.126:8888/api/lancamentos/conta/${id}`);
    let lancamentos = await resp.json();

    let html = "";

    lancamentos.forEach(l => {
        html += `
            <tr>
                <td>${l.tipo}</td>
                <td>R$ ${l.valor.toFixed(2)}</td>
            </tr>
        `;
    });

    $("#lista").html(html);
}