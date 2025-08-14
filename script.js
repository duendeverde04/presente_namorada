// Data que vocês começaram a namorar
let dataInicio = new Date("2024-06-14"); 

function calcularDias() {
    let hoje = new Date();
    let diferenca = hoje - dataInicio;
    let dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    document.getElementById("dias").innerText = dias;
}

calcularDias();

// Mostrar mensagem secreta
function mostrarMensagem() {
    document.getElementById("mensagem-secreta").classList.toggle("oculto");
}

// Tocar música
function tocarMusica() {
    const audio = document.getElementById("musica");
    audio.play().catch(err => console.log("Erro ao tocar música:", err));
}

// Criar corações animados
function criarCoracao() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(criarCoracao, 300);
