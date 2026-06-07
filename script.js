
// CÓDIGO REALIZADO COM RECURSO A IA


// ── Menu de navegação ──────────────────────────────────
  function toggleMenu() {
    const overlay = document.getElementById('nav-overlay');
    const btn     = document.getElementById('hamburger');
    const isOpen  = overlay.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMenu() {
    const overlay = document.getElementById('nav-overlay');
    const btn     = document.getElementById('hamburger');
    overlay.classList.remove('open');
    btn.classList.remove('open');
    btn.setAttribute('aria-label', 'Abrir menu');
    document.body.style.overflow = '';
  }

  // Fechar ao clicar fora (no overlay escuro mas não num link)
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('nav-overlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeMenu();
    });
  });

// ── Video expand / collapse ────────────────────────────
  function expandVideo() {
    const hero = document.getElementById('hero');
    hero.classList.add('expanded');
    hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function collapseVideo() {
    const hero = document.getElementById('hero');
    hero.classList.remove('expanded');
  }

  // ── Tab filtering ──────────────────────────────────────
  function filterCards(type) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');

    document.querySelectorAll('.card').forEach(card => {
      if (type === 'todos' || card.dataset.type === type) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }

  // ── Form submit ────────────────────────────────────────
  function submitForm() {
    const nome = document.getElementById('nome').value.trim();
    const tipo = document.getElementById('tipo').value;
    const texto = document.getElementById('testemunho').value.trim();

    if (!nome || !tipo || !texto) {
      alert('Por favor preenche todos os campos antes de enviar.');
      return;
    }

    // Label legível por tipo
    const tipoLabel = {
      enfermeiro: 'Enfermeiro/a',
      paciente:   'Paciente',
      familiar:   'Familiar'
    }[tipo] || tipo;

    // Adiciona novo card com data-type para aplicar estilos automáticos
    const grid = document.getElementById('cards-grid');
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.type = tipo;
    card.innerHTML = `
      <span class="quote-mark">"</span>
      <p class="quote-text">${texto}</p>
      <div>
        <div class="author-name">${nome}</div>
        <div class="author-role">${tipoLabel}</div>
      </div>
      <span class="card-tag">${tipoLabel}</span>
    `;
    grid.appendChild(card);

    // Animar entrada do novo card
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    requestAnimationFrame(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    });

    // Limpar
    document.getElementById('nome').value = '';
    document.getElementById('tipo').value = '';
    document.getElementById('testemunho').value = '';

    // Scroll para testemunhos
    document.getElementById('testemunhos').scrollIntoView({ behavior: 'smooth' });

    // Botão fica vermelho temporariamente
    const btn = document.querySelector('.btn-submit');
    btn.style.background = 'var(--rose)';
    btn.style.boxShadow = '0 6px 24px rgba(144,39,78,0.4)';
    btn.textContent = '✓ Enviado!';
    setTimeout(() => {
      btn.style.background = '';
      btn.style.boxShadow = '';
      btn.textContent = 'Enviar';
    }, 3000);
  }

  // ── Fade-in on scroll ─────────────────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .video-player, .form-card, .about-text').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });