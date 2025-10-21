// Scroll suave ao clicar em links internos (caso adicione um menu futuro)
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const destino = document.querySelector(this.getAttribute('href'));
        if (destino) {
            destino.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// Exemplo de animação simples: fade-in ao carregar (ate aqui codigo original)

window.addEventListener('load', () => {
    document.querySelectorAll('.text-box').forEach(box => {
        box.style.opacity = '0';
        box.style.transform = 'translateY(20px)';
        setTimeout(() => {
            box.style.transition = 'all 1s ease';
            box.style.opacity = '1';
            box.style.transform = 'translateY(0)';
        }, 300);
    });
});


// Função para esconder todas as text-boxes
function esconderTextBoxes() {
    document.querySelectorAll('.text-box').forEach(box => {
        box.style.opacity = '0';
        box.style.pointerEvents = 'none';
    });
}

// Função para mostrar todas as text-boxes
function mostrarTextBoxes() {
    document.querySelectorAll('.text-box').forEach(box => {
        box.style.opacity = '1';
        box.style.pointerEvents = 'auto';
    });
}

// Detecta se o clique/pressão é fora das text-boxes
function isClickForaTextBox(event) {
    return !event.target.closest('.text-box');
}

// Eventos para mouse (desktop)
document.addEventListener('mousedown', function (event) {
    if (isClickForaTextBox(event)) {
        esconderTextBoxes();
    }
});
document.addEventListener('mouseup', function () {
    mostrarTextBoxes();
});

// Eventos para toque (mobile)
document.addEventListener('touchstart', function (event) {
    if (isClickForaTextBox(event)) {
        esconderTextBoxes();
    }
});
document.addEventListener('touchend', function () {
    mostrarTextBoxes();
});