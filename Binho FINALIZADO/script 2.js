document.addEventListener('DOMContentLoaded', () => {

  // ANIMAÇÃO AO ROLAR A PÁGINA
  const elementos = document.querySelectorAll(
    '.hero-copy, .hero-art, .copy, .person-wrap, .step, .platform-copy, .platform-shot, .timeline-item, .data-cards article, .closing-copy, .closing img'
  );

  if ('IntersectionObserver' in window) {
    elementos.forEach(elemento => elemento.classList.add('reveal'));

    const observer = new IntersectionObserver((entradas) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observer.unobserve(entrada.target);
        }
      });
    }, {
      threshold: 0.15
    });

    elementos.forEach(elemento => observer.observe(elemento));
  } else {
    elementos.forEach(elemento => elemento.classList.add('visible'));
  }


  // DESTAQUE DAS ETAPAS
  const etapas = document.querySelectorAll('.step');

  etapas.forEach(etapa => {
    etapa.addEventListener('click', () => {
      etapas.forEach(item => item.classList.remove('active'));
      etapa.classList.add('active');
    });
  });


  // ANIMAÇÃO DOS CARDS
  const cards = document.querySelectorAll('.data-cards article');

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });


  // MENU DE NAVEGAÇÃO
  const links = document.querySelectorAll('.site-header nav a');

  links.forEach(link => {
    link.addEventListener('click', evento => {
      const href = link.getAttribute('href');

      // Só intercepta links internos, como #modulos
      if (!href || !href.startsWith('#')) return;

      const destino = document.querySelector(href);

      if (destino) {
        evento.preventDefault();
        destino.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  // ANIMAÇÃO DO TÍTULO PRINCIPAL
  const titulo = document.querySelector('.hero h1');

  if (titulo) {
    titulo.style.opacity = '0';

    requestAnimationFrame(() => {
      titulo.style.transition = 'opacity 1s ease';
      titulo.style.opacity = '1';
    });
  }


  // MENSAGEM DE TESTE NO CONSOLE
  console.log('Site Binho carregado com sucesso!');

});