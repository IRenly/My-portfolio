// Script simplificado sin imports - para funcionar directamente en el navegador
console.log('🎯 Cargando certificaciones gesture simple...');

// Función para cargar dependencias
function loadDependencies() {
  return new Promise((resolve) => {
    // Cargar DragGesture
    const dragScript = document.createElement('script');
    dragScript.src = 'https://cdn.jsdelivr.net/npm/@use-gesture/vanilla@10.3.1/dist/gesture.umd.js';
    dragScript.onload = () => {
      // Cargar canvas-confetti
      const confettiScript = document.createElement('script');
      confettiScript.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.2/dist/confetti.browser.min.js';
      confettiScript.onload = () => {
        resolve();
      };
      document.head.appendChild(confettiScript);
    };
    document.head.appendChild(dragScript);
  });
}

// Función principal de inicialización
function initCertificationsGesture() {
  console.log('🎯 Inicializando certificaciones gesture...');
  
  // Verificar si las dependencias están disponibles
  if (typeof DragGesture === 'undefined' || typeof confetti === 'undefined') {
    console.log('⚠️ Dependencias no disponibles, cargando...');
    loadDependencies().then(() => {
      initCertificationsGesture();
    });
    return;
  }
  
  const certifications = JSON.parse(document.getElementById('cert-data')?.textContent || '[]');
  
  let currentCardIndex = certifications.length - 1;
  let activeCategory = "Todos";
  let visibleCards = [];

  // Elementos
  const cardsStack = document.getElementById('cards-stack');
  const cards = Array.from(document.querySelectorAll('.certification-card'));
  const modal = document.getElementById('cert-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const discardBtn = document.getElementById('discard-btn');
  const keepBtn = document.getElementById('keep-btn');
  const resetBtn = document.getElementById('reset-btn');
  const emptyState = document.getElementById('empty-state');
  const categoryBtns = document.querySelectorAll('.category-btn');
  const mobileCategoryBtns = document.querySelectorAll('.mobile-category-btn');
  const viewedCount = document.getElementById('viewed-count');
  const totalCount = document.getElementById('total-count');
  const progressBar = document.getElementById('progress-bar');
  const mobileViewedCount = document.getElementById('mobile-viewed-count');
  const mobileTotalCount = document.getElementById('mobile-total-count');
  const mobileProgressBar = document.getElementById('mobile-progress-bar');
  const mobileCategoriesList = document.getElementById('mobile-categories-list');
  const scrollLeftIndicator = document.getElementById('scroll-left-indicator');
  const scrollRightIndicator = document.getElementById('scroll-right-indicator');
  
  // Variables para tracking de progreso por categoría
  const totalCards = certifications.length;
  let cardsViewed = 0;
  let cardsViewedInCurrentCategory = 0;
  let totalCardsInCurrentCategory = 0;

  // Constantes de física
  const SWIPE_THRESHOLD = 100;
  const VELOCITY_THRESHOLD = 0.3;
  const ROTATION_FACTOR = 15;

  // Inicializar
  visibleCards = cards.filter(card => card.style.display !== 'none');
  cardsViewedInCurrentCategory = 0;
  totalCardsInCurrentCategory = cards.length;
  updateProgress();
  initMobileScrollIndicators();

  // Función para obtener la tarjeta actual
  function getCurrentCard() {
    return visibleCards[currentCardIndex];
  }

  // Función para actualizar el progreso
  function updateProgress() {
    const progress = totalCardsInCurrentCategory > 0 ? (cardsViewedInCurrentCategory / totalCardsInCurrentCategory) * 100 : 0;
    
    if (viewedCount) viewedCount.textContent = cardsViewedInCurrentCategory;
    if (totalCount) totalCount.textContent = totalCardsInCurrentCategory;
    if (progressBar) progressBar.style.width = `${progress}%`;
    
    if (mobileViewedCount) mobileViewedCount.textContent = cardsViewedInCurrentCategory;
    if (mobileTotalCount) mobileTotalCount.textContent = totalCardsInCurrentCategory;
    if (mobileProgressBar) mobileProgressBar.style.width = `${progress}%`;
  }

  // Función para filtrar tarjetas
  function filterCards(category) {
    cardsViewedInCurrentCategory = 0;
    activeCategory = category;
    
    totalCardsInCurrentCategory = cards.filter(card => {
      const cardCategory = card.dataset.category;
      return category === "Todos" || cardCategory === category;
    }).length;
    
    cards.forEach((card, index) => {
      const cardCategory = card.dataset.category;
      const shouldShow = category === "Todos" || cardCategory === category;
      
      if (shouldShow) {
        card.style.display = 'block';
        card.style.transform = '';
        card.style.transition = '';
        card.style.opacity = '1';
        card.classList.remove('removing', 'spring-back', 'dragging');
      } else {
        card.style.display = 'none';
      }
    });
    
    visibleCards = cards.filter(card => card.style.display !== 'none');
    currentCardIndex = visibleCards.length - 1;
    
    updateProgress();
    updateCategoryCounts();
    
    if (visibleCards.length === 0) {
      showEmptyState();
    } else {
      hideEmptyState();
    }
  }

  // Función para mostrar estado vacío
  function showEmptyState() {
    if (emptyState) emptyState.style.display = 'block';
    if (cardsStack) cardsStack.style.display = 'none';
  }

  // Función para ocultar estado vacío
  function hideEmptyState() {
    if (emptyState) emptyState.style.display = 'none';
    if (cardsStack) cardsStack.style.display = 'block';
  }

  // Función para actualizar contadores de categorías
  function updateCategoryCounts() {
    const categories = {};
    visibleCards.forEach(card => {
      const category = card.dataset.category;
      categories[category] = (categories[category] || 0) + 1;
    });
    
    [...categoryBtns, ...mobileCategoryBtns].forEach(btn => {
      const category = btn.dataset.category;
      const count = categories[category] || 0;
      const countElement = btn.querySelector('.category-count, .mobile-category-count');
      if (countElement) countElement.textContent = count;
    });
  }

  // Función para mostrar modal
  function showModal(cert) {
    if (!modal || !modalBody) return;
    
    modalBody.innerHTML = `
      <div class="cert-details">
        <div class="cert-image-container">
          <img src="${cert.image}" alt="${cert.name}" class="cert-image" />
        </div>
        <div class="cert-content">
          <h3 class="cert-name">${cert.name}</h3>
          <p class="cert-description">${cert.description}</p>
          <div class="cert-actions">
            <a href="${cert.verifyUrl}" target="_blank" class="verify-btn">
              <svg class="verify-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Verificar Certificado
            </a>
          </div>
        </div>
      </div>
    `;
    
    modal.style.display = 'flex';
  }

  // Función para ocultar modal
  function hideModal() {
    if (modal) modal.style.display = 'none';
  }

  // Función para remover tarjeta
  function removeCard() {
    const currentCard = getCurrentCard();
    if (!currentCard) return;
    
    currentCard.classList.add('removing');
    currentCard.style.transform = 'translateX(-100vw) rotate(-30deg)';
    currentCard.style.opacity = '0';
    
    setTimeout(() => {
      currentCard.style.display = 'none';
      visibleCards = visibleCards.filter(card => card !== currentCard);
      currentCardIndex = Math.min(currentCardIndex, visibleCards.length - 1);
      cardsViewed++;
      cardsViewedInCurrentCategory++;
      
      updateProgress();
      
      if (visibleCards.length === 0) {
        showEmptyState();
      }
    }, 300);
  }

  // Función para mantener tarjeta
  function keepCard() {
    const currentCard = getCurrentCard();
    if (!currentCard) return;
    
    currentCardIndex = Math.max(0, currentCardIndex - 1);
    updateProgress();
  }

  // Función para reiniciar
  function resetCards() {
    cards.forEach(card => {
      card.style.display = 'block';
      card.style.transform = '';
      card.style.transition = '';
      card.style.opacity = '1';
      card.classList.remove('removing', 'spring-back', 'dragging');
    });
    
    visibleCards = cards.filter(card => {
      const cardCategory = card.dataset.category;
      return activeCategory === "Todos" || cardCategory === activeCategory;
    });
    
    currentCardIndex = visibleCards.length - 1;
    cardsViewedInCurrentCategory = 0;
    totalCardsInCurrentCategory = visibleCards.length;
    
    updateProgress();
    hideEmptyState();
    
    // Efecto confetti
    if (typeof confetti !== 'undefined') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }

  // Función para inicializar indicadores de scroll móvil
  function initMobileScrollIndicators() {
    if (!mobileCategoriesList || !scrollLeftIndicator || !scrollRightIndicator) return;

    function updateScrollIndicators() {
      const { scrollLeft, scrollWidth, clientWidth } = mobileCategoriesList;
      
      scrollLeftIndicator.style.opacity = scrollLeft > 10 ? '1' : '0';
      scrollRightIndicator.style.opacity = scrollLeft < scrollWidth - clientWidth - 10 ? '1' : '0';
    }

    updateScrollIndicators();
    mobileCategoriesList.addEventListener('scroll', updateScrollIndicators);
    window.addEventListener('resize', updateScrollIndicators);
  }

  // Event listeners
  if (modalClose) {
    modalClose.addEventListener('click', hideModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) hideModal();
    });
  }

  if (discardBtn) {
    discardBtn.addEventListener('click', removeCard);
  }

  if (keepBtn) {
    keepBtn.addEventListener('click', keepCard);
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetCards);
  }

  // Event listeners para filtros
  [...categoryBtns, ...mobileCategoryBtns].forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      filterCards(category);
    });
  });

  // Drag gesture
  if (visibleCards.length > 0) {
    const currentCard = getCurrentCard();
    if (currentCard) {
      DragGesture(currentCard, {
        onDrag: ({ active, movement: [mx], direction: [xDir], velocity: [vx] }) => {
          if (active) {
            currentCard.classList.add('dragging');
            const rotation = (mx / window.innerWidth) * ROTATION_FACTOR;
            currentCard.style.transform = `translateX(${mx}px) rotate(${rotation}deg)`;
            currentCard.style.transition = 'none';
          }
        },
        onDragEnd: ({ active, movement: [mx], direction: [xDir], velocity: [vx] }) => {
          if (!active) {
            currentCard.classList.remove('dragging');
            currentCard.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            
            const swipeThreshold = SWIPE_THRESHOLD;
            const velocityThreshold = VELOCITY_THRESHOLD;
            
            if (Math.abs(mx) > swipeThreshold || Math.abs(vx) > velocityThreshold) {
              removeCard();
            } else {
              currentCard.style.transform = '';
              currentCard.classList.add('spring-back');
              setTimeout(() => {
                currentCard.classList.remove('spring-back');
              }, 300);
            }
          }
        }
      });
    }
  }

  console.log('✅ Certificaciones gesture inicializado');
}

// Exponer función globalmente
window.initCertificationsGesture = initCertificationsGesture;
