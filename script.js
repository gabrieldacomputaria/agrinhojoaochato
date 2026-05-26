// Aguarda o carregamento do documento
document.addEventListener('DOMContentLoaded', () => {
    const botao = document.getElementById('btn-interativo');
    
    // Adiciona evento de clique para alternar o tema do projeto
    botao.addEventListener('click', () => {
        document.body.classList.toggle('sustentavel');
        
        // Altera o texto do botão conforme o modo ativo
        if(document.body.classList.contains('sustentavel')) {
            botao.textContent = "Modo Padrão";
        } else {
            botao.textContent = "Modo Sustentável";
        }
    });
});

