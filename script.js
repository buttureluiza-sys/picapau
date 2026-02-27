// Selecionando os elementos
const imagem = document.getElementById('gifImagem');
const btnNeon = document.getElementById('botaoNeon');

// Pegando os caminhos dos arquivos dos atributos 'data'
const urlEstatica = imagem.getAttribute('data-static');
const urlGif = imagem.getAttribute('data-gif');

/* ==========================================
   LÓGICA DO HOVER (PASSAR O MOUSE)
   ========================================== */

// Quando o mouse ENTRA: troca para o GIF
imagem.addEventListener('mouseenter', () => {
    imagem.src = urlGif;
});

// Quando o mouse SAI: volta para a foto estática
imagem.addEventListener('mouseleave', () => {
    imagem.src = urlEstatica;
});

/* ==========================================
   LÓGICA DO MODO NEON
   ========================================== */
btnNeon.addEventListener('click', () => {
    document.body.classList.toggle('neon-active');
    
    // Troca o texto do botão
    if (document.body.classList.contains('neon-active')) {
        btnNeon.textContent = "Desativar Modo Neon";
    } else {
        btnNeon.textContent = "Ativar Modo Neon";
    }
});