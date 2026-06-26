// Seleciona os elementos do HTML
const botaoCurtir = document.getElementById('btn-curtir');
const contadorCurtidas = document.getElementById('contador');

let curtidas = 0;

// Adiciona o evento de clique ao botão
botaoCurtir.addEventListener('click', () => {
    curtidas++;
    contadorCurtidas.textContent = curtidas;
    
    // Efeito visual simples ao clicar
    botaoCurtir.style.transform = "scale(1.05)";
    setTimeout(() => {
        botaoCurtir.style.transform = "scale(1)";
    }, 100);
});