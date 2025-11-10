// script.js (Versão Final Estável)

document.addEventListener("DOMContentLoaded", () => {
   // Offset do Header (usando 60px, que é o valor no seu CSS)
    const HEADER_OFFSET = 60; 

    // === Lógica do Menu Mobile (Toggle) ===
    const navToggle = document.getElementById('navToggle'); // Botão
    const mainNav = document.getElementById('mainNav'); // Menu

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', String(!expanded));
        });
    }

    // === Scroll suave com Fechamento do menu ===
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            
            // CRÍTICO: Fecha o menu mobile (se aberto) ao clicar no link
            if (mainNav && mainNav.classList.contains('open')) {
                mainNav.classList.remove('open');
                if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
            }
            
            // Lógica de scroll suave
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                e.preventDefault();
                // Rola para a seção, compensando o header
                window.scrollTo({ top: target.offsetTop - HEADER_OFFSET, behavior: 'smooth' });
            }
        });
    });
    // 1. Atualiza o ano no rodapé
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }



    // 2. Scroll suave para navegação entre seções
    // Offset ajustado para 72px (altura do seu header) para alinhamento perfeito.
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (targetEl){
        const offset = 72; // Você usava 72px
        // CRÍTICO: Ajustamos o offset para 60px (altura do header) + 5px de respiro.
        const headerHeight = 65; 
        
        const rect = targetEl.getBoundingClientRect();
        // Subtrai a altura do header da posição do elemento
        const top = rect.top + window.pageYOffset - headerHeight; 
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
        });
    });

    // === 3. Lógica para Animação de Barras de Status (Intersection Observer) ===
    function animateStatusBars() {
        // Adiciona um pequeno delay para que a animação seja visível
        setTimeout(() => {
            document.querySelectorAll(".bar-fill").forEach(bar => {
                bar.style.transition = 'width 1.5s ease-out';
                const val = bar.getAttribute("data-value");
                bar.style.width = val;
            });
        }, 600);
    }

    function resetStatusBars() {
        document.querySelectorAll(".bar-fill").forEach(bar => {
            bar.style.transition = 'none';
            bar.style.width = '0%';
        });
    }

    const statusSection = document.getElementById('status');
    if (statusSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStatusBars();
                } else {
                    resetStatusBars();
                }
            });
        }, {
            threshold: 0.2
        });
        observer.observe(statusSection);
    }
    // Fim da lógica das Barras de Status

    // === NOVO: 4. Lógica para Animação de Entrada (Fade-in e Slide-up) ===
    const animateOptions = {
      root: null, // viewport
      rootMargin: '0px',
      threshold: [0.0, 0.1] // Dispara quando 20% do elemento está visível
    };

    const animateObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // O elemento entrou na viewport, torna-o visível
          entry.target.classList.add('animate-visible');
          // Para de observar o elemento, pois ele já animou
          observer.unobserve(entry.target); 
        }
      });
    }, animateOptions);

    // Seleciona todos os elementos que têm a classe 'animate-hidden'
    document.querySelectorAll('.animate-hidden').forEach(el => {
      animateObserver.observe(el);
    });
    // ===================================================================

    // 5. Controle de Música
    const btn = document.getElementById("musicControl");
    const audio = document.getElementById("tavernAudio");
    let playing = false; 

    if (btn && audio) {
        btn.addEventListener("click", () => {
            if (!playing) {
                audio.play().catch(e => console.error("Erro ao tentar tocar áudio:", e)); 
                btn.textContent = "🔇";
                btn.title = "Silenciar música da Taverna";
                playing = true;
            } else {
                audio.pause();
                btn.textContent = "🔊";
                btn.title = "Tocar música da Taverna";
                playing = false;
            }
        });
    }
});