document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    const header = document.querySelector('.header');
    
    // --- Lógica do Menu Hamburger ---
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        // Altera o ícone de menu para 'X' quando aberto
        const icon = menuToggle.querySelector('i');
        if (nav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times'); // Ícone de fechar (X)
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // --- Lógica do Header Fixo (Sticky) ---
    function handleScroll() {
        if (window.scrollY > 100) { // Se o usuário rolou mais de 100px
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', handleScroll);
    // Chama a função uma vez ao carregar para verificar a posição inicial
    handleScroll(); 

    // --- Lógica de Animações de Scroll (Intersection Observer) ---
    const faders = document.querySelectorAll('.fade-in, .fade-in-up, .slide-in-left, .slide-in-right');

    const appearOptions = {
        threshold: 0.3, // O elemento deve estar 30% visível para ativar a animação
        rootMargin: "0px 0px -50px 0px" // Reduz o trigger em 50px do fundo da viewport
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                appearOnScroll.unobserve(entry.target); // Para a observação depois de animar
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // Animações especiais para o Hero (acontecem uma vez ao carregar)
    const heroText = document.querySelectorAll('.animate-hero-text');
    const heroButtons = document.querySelector('.animate-hero-buttons');

    if (heroText.length > 0) {
        heroText[0].style.animationDelay = '0.3s';
        heroText[1].style.animationDelay = '0.6s';
    }
    if (heroButtons) {
        heroButtons.style.animationDelay = '0.9s';
    }
});