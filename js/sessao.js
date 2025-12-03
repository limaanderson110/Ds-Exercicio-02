let tempoLimite = 60000; // 1 minuto
let ultimoUso = Date.now();

function resetarTimer() {
    ultimoUso = Date.now();
}

setInterval(() => {
    if (localStorage.clienteAutenticado) {
        if (Date.now() - ultimoUso > tempoLimite) {
            alert("Sessão expirada!");
            localStorage.removeItem("clienteAutenticado");
            window.location.href = "login.html";
        }
    }
}, 5000);

document.addEventListener("click", resetarTimer);
document.addEventListener("keydown", resetarTimer);
document.addEventListener("mousemove", resetarTimer);