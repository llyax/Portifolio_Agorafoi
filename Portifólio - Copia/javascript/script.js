// Script do portfólio da Isa

document.addEventListener('DOMContentLoaded', () => {

    const blocos = document.querySelectorAll(
        '.Container, .resumo, .gostos-container, .Curiosidades-container, .perfil-rodape, .card-sketchbook'
    );

    const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if ('IntersectionObserver' in window && !semAnimacao) {
        const observadorBlocos = new IntersectionObserver((entradas, observador) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visivel');
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.15 });

        blocos.forEach(bloco => {
            bloco.classList.add('reveal');
            observadorBlocos.observe(bloco);
        });
    }


    const links = document.querySelectorAll('nav a');
    const secoes = document.querySelectorAll('main section');

    if ('IntersectionObserver' in window) {
        const observadorSecoes = new IntersectionObserver(entradas => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    links.forEach(link => {
                        const ehDaSecao = link.getAttribute('href') === '#' + entrada.target.id;
                        link.classList.toggle('ativo', ehDaSecao);
                    });
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px' }); 

        secoes.forEach(secao => observadorSecoes.observe(secao));
    }

   
    const botaoTopo = document.createElement('button');
    botaoTopo.className = 'botao-topo';
    botaoTopo.type = 'button';
    botaoTopo.setAttribute('aria-label', 'Voltar ao topo');
    botaoTopo.innerHTML = '<i class="bi bi-arrow-up"></i>';
    document.body.appendChild(botaoTopo);

    window.addEventListener('scroll', () => {
        botaoTopo.classList.toggle('mostrar', window.scrollY > 400);
    });

    botaoTopo.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});