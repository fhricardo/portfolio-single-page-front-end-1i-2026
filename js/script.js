// 1. Seleção dos elementos do HTML (Mantendo as suas consts)
const modal = document.querySelector('.modal');
const botoesCards = document.querySelectorAll('.trabalhos .btn, #trabalhos .btn');
const botaoFechar = document.querySelector('.modal .fechar');

// Como o CSS deixa o modal aberto, começamos escondendo ele via JavaScript
modal.style.display = 'none';

// 2. Criar a função que Abre o Modal (ela recebe o número do card)
function abrirModal(posicaoDoCard) {
    console.log("O botão clicado foi o do card na posição: " + posicaoDoCard);

    // (No futuro, usaremos essa posição para buscar no Array de dados)

    modal.style.display = 'block'; // Mostra o modal na tela
    document.body.style.overflow = 'hidden'
}

// 3. Criar a função que Fecha o Modal
function fecharModal() {
    modal.style.display = 'none'; // Esconde o modal da tela
    document.body.style.overflow = ''
}

// 4. Mapear cada botão e passar sua posição (índice) para a função abrir
// O 'i' representa a posição do botão (começando em 0 para o primeiro card, 1 para o segundo...)
botoesCards.forEach(function (botao, i) {
    botao.addEventListener('click', function (evento) {
        evento.preventDefault(); // Evita que a página recarregue ou pule ao clicar no link

        abrirModal(i); // Passa a posição atual do card como parâmetro
    });
});

// 5. Configurar o clique no botão "X" para fechar
botaoFechar.addEventListener('click', fecharModal);