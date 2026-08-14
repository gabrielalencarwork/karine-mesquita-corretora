/* ==========================================================================
   INTERATIVIDADE & LÓGICA — KARINE MESQUITA | CORRETORA DE IMÓVEIS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initPropertyFilters();
  initFinancingCalculator();
  initReelsModal();
  initStoriesModal();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. SCROLL HEADER & ANIMAÇÕES DE ENTRADA
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* --------------------------------------------------------------------------
   2. MENU MOBILE TOGGLE
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Fechar menu ao clicar em qualquer link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   3. FILTROS DE IMÓVEIS (DASHBOARD SHOWCASE)
   -------------------------------------------------------------------------- */
function initPropertyFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const propCards = document.querySelectorAll('.prop-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Atualizar estado ativo
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      propCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forward';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. CALCULADORA DE FINANCIAMENTO SEM MEDO (REAL-TIME SIMULATOR)
   -------------------------------------------------------------------------- */
function initFinancingCalculator() {
  const rendaInput = document.getElementById('calc-renda');
  const rendaValueDisp = document.getElementById('calc-renda-val');
  const valorImovelInput = document.getElementById('calc-valor-imovel');
  const valorImovelDisp = document.getElementById('calc-valor-val');

  const resEntrada = document.getElementById('res-entrada');
  const resFinanciado = document.getElementById('res-financiado');
  const resParcela = document.getElementById('res-parcela');
  const calcWhatsappBtn = document.getElementById('calc-whatsapp-btn');

  if (!rendaInput || !valorImovelInput) return;

  function formatBRL(val) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);
  }

  function calculate() {
    const renda = parseFloat(rendaInput.value) || 5000;
    const valorImovel = parseFloat(valorImovelInput.value) || 250000;

    // Regra prática de financiamento imobiliário (Caixa / SBPE / Minha Casa Minha Vida)
    // 1. Entrada estimada mínima de 20% do imóvel
    const entradaEstimada = Math.max(valorImovel * 0.20, valorImovel - (renda * 45));
    const financiado = Math.max(0, valorImovel - entradaEstimada);

    // 2. Parcela máxima correspondente a no máximo 30% da renda familiar bruta
    const parcelaEstimada = Math.min(renda * 0.30, financiado * 0.0078);

    // Atualizar UI
    if (rendaValueDisp) rendaValueDisp.textContent = formatBRL(renda);
    if (valorImovelDisp) valorImovelDisp.textContent = formatBRL(valorImovel);

    if (resEntrada) resEntrada.textContent = formatBRL(entradaEstimada);
    if (resFinanciado) resFinanciado.textContent = formatBRL(financiado);
    if (resParcela) resParcela.textContent = formatBRL(parcelaEstimada) + ' /mês';

    // Atualizar Link do WhatsApp com a simulação preenchida
    if (calcWhatsappBtn) {
      const msg = `Olá Karine! Fiz uma simulação de financiamento no site: Renda Familiar: ${formatBRL(renda)} | Imóvel desejado: ${formatBRL(valorImovel)} | Parcela estimada: ${formatBRL(parcelaEstimada)}. Gostaria de analisar meu crédito!`;
      calcWhatsappBtn.href = `https://wa.me/5585999999999?text=${encodeURIComponent(msg)}`;
    }
  }

  rendaInput.addEventListener('input', calculate);
  valorImovelInput.addEventListener('input', calculate);

  // Execução inicial
  calculate();
}

/* --------------------------------------------------------------------------
   5. REEL STACK MODAL (REPRODUÇÃO DOS VÍDEOS DE PROVA SOCIAL)
   -------------------------------------------------------------------------- */
function initReelsModal() {
  const reelCards = document.querySelectorAll('.reel-card');
  const modalOverlay = document.getElementById('reel-modal');
  const modalTitle = document.getElementById('reel-modal-title');
  const modalTag = document.getElementById('reel-modal-tag');
  const modalDesc = document.getElementById('reel-modal-desc');
  const closeModalBtn = document.getElementById('close-reel-modal');

  if (!modalOverlay) return;

  reelCards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.getAttribute('data-title') || 'Vídeo de Karine Mesquita';
      const tag = card.getAttribute('data-tag') || 'DIRETO DO INSTAGRAM';
      const desc = card.getAttribute('data-desc') || 'Confira os bastidores e dicas exclusivas da Karine!';

      if (modalTitle) modalTitle.textContent = title;
      if (modalTag) modalTag.textContent = tag;
      if (modalDesc) modalDesc.textContent = desc;

      modalOverlay.classList.add('active');
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });
}

/* --------------------------------------------------------------------------
   6. STORIES HIGHLIGHTS MODAL (.hl)
   -------------------------------------------------------------------------- */
function initStoriesModal() {
  const storyItems = document.querySelectorAll('.hl-item');
  const storyModal = document.getElementById('story-modal');
  const storyTitle = document.getElementById('story-title');
  const storyText = document.getElementById('story-text');
  const closeStoryBtn = document.getElementById('close-story-modal');
  const progressBar = document.getElementById('story-progress');

  if (!storyModal) return;

  storyItems.forEach(item => {
    item.addEventListener('click', () => {
      const label = item.querySelector('.hl-label').textContent;
      const desc = item.getAttribute('data-story-desc') || `Confira os bastidores do dia a dia na categoria ${label}!`;

      if (storyTitle) storyTitle.textContent = label;
      if (storyText) storyText.textContent = desc;

      storyModal.classList.add('active');

      // Animação da barra de progresso do story (5 segundos)
      if (progressBar) {
        progressBar.style.width = '0%';
        setTimeout(() => {
          progressBar.style.transition = 'width 5s linear';
          progressBar.style.width = '100%';
        }, 50);
      }
    });
  });

  if (closeStoryBtn) {
    closeStoryBtn.addEventListener('click', () => {
      storyModal.classList.remove('active');
      if (progressBar) progressBar.style.transition = 'none';
    });
  }

  storyModal.addEventListener('click', (e) => {
    if (e.target === storyModal) {
      storyModal.classList.remove('active');
    }
  });
}

/* --------------------------------------------------------------------------
   7. FORMULÁRIO DE CONTATO (DIAGNÓSTICO GRÁTIS)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('diagnostic-form');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('form-nome').value.trim();
    const whatsapp = document.getElementById('form-whatsapp').value.trim();
    const objetivo = document.getElementById('form-objetivo').value;
    const valor = document.getElementById('form-valor').value;
    const mensagem = document.getElementById('form-mensagem').value.trim();

    if (!nome || !whatsapp) {
      alert('Por favor, preencha seu nome e WhatsApp!');
      return;
    }

    const text = `Olá Karine! Meu nome é ${nome}. 
Objetivo: ${objetivo}
Faixa de valor: ${valor}
Contato: ${whatsapp}
Mensagem: ${mensagem || 'Gostaria de agendar meu diagnóstico gratuito!'}`;

    const whatsappUrl = `https://wa.me/5585999999999?text=${encodeURIComponent(text)}`;

    // Feedback visual e redirecionamento
    const btnSubmit = form.querySelector('button[type="submit"]');
    if (btnSubmit) {
      btnSubmit.innerHTML = '<span>Redirecionando para o WhatsApp...</span>';
    }

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      if (btnSubmit) {
        btnSubmit.innerHTML = '<span>Quero meu diagnóstico grátis!</span>';
      }
    }, 800);
  });
}
