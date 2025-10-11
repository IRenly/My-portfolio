// @ts-nocheck
import { DragGesture } from '@use-gesture/vanilla'
import confetti from 'canvas-confetti'

document.addEventListener('DOMContentLoaded', () => {
  const certifications = JSON.parse(document.getElementById('cert-data')?.textContent || '[]')
  
  let currentCardIndex = certifications.length - 1
  let activeCategory = "Todos"
  let visibleCards = [] // Array para rastrear las tarjetas visibles

  // Elementos
  const cardsStack = document.getElementById('cards-stack')
  const cards = Array.from(document.querySelectorAll('.certification-card'))
  const modal = document.getElementById('cert-modal')
  const modalBody = document.getElementById('modal-body')
  const modalClose = document.getElementById('modal-close')
  const discardBtn = document.getElementById('discard-btn')
  const keepBtn = document.getElementById('keep-btn')
  const resetBtn = document.getElementById('reset-btn')
  const emptyState = document.getElementById('empty-state')
  const categoryBtns = document.querySelectorAll('.category-btn')
  const mobileCategoryBtns = document.querySelectorAll('.mobile-category-btn')
  const viewedCount = document.getElementById('viewed-count')
  const totalCount = document.getElementById('total-count')
  const progressBar = document.getElementById('progress-bar')
  const mobileViewedCount = document.getElementById('mobile-viewed-count')
  const mobileTotalCount = document.getElementById('mobile-total-count')
  const mobileProgressBar = document.getElementById('mobile-progress-bar')
  const mobileCategoriesList = document.getElementById('mobile-categories-list')
  const scrollLeftIndicator = document.getElementById('scroll-left-indicator')
  const scrollRightIndicator = document.getElementById('scroll-right-indicator')
  
  // Variables para tracking de progreso por categoría
  const totalCards = certifications.length
  let cardsViewed = 0
  let cardsViewedInCurrentCategory = 0
  let totalCardsInCurrentCategory = 0

  // Constantes de física
  const SWIPE_THRESHOLD = 100 // Distancia mínima para considerar swipe
  const VELOCITY_THRESHOLD = 0.3 // Velocidad mínima para auto-swipe (de DragGesture)
  const ROTATION_FACTOR = 15 // Factor de rotación basado en movimiento

  // Inicializar
  visibleCards = cards.filter(card => card.style.display !== 'none') // Inicializar array de tarjetas visibles
  cardsViewedInCurrentCategory = 0 // Asegurar que el contador esté en 0 al inicio
  totalCardsInCurrentCategory = cards.length // Inicializar con "Todos" (todas las tarjetas)
  updateProgress()
  initMobileScrollIndicators()

  // Filtros de categoría (desktop)
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category
      activeCategory = category
      
      categoryBtns.forEach(b => b.classList.remove('active'))
      btn.classList.add('active')
      
      // También actualizar filtros móviles
      mobileCategoryBtns.forEach(b => b.classList.remove('active'))
      const mobileBtn = document.querySelector(`[data-category="${category}"].mobile-category-btn`)
      if (mobileBtn) mobileBtn.classList.add('active')
      
      filterCards(category)
    })
  })

  // Filtros de categoría (móvil)
  mobileCategoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category
      activeCategory = category
      
      mobileCategoryBtns.forEach(b => b.classList.remove('active'))
      btn.classList.add('active')
      
      // También actualizar filtros desktop
      categoryBtns.forEach(b => b.classList.remove('active'))
      const desktopBtn = document.querySelector(`[data-category="${category}"].category-btn`)
      if (desktopBtn) desktopBtn.classList.add('active')
      
      filterCards(category)
    })
  })

  function filterCards(category) {
    // Siempre resetear el contador cuando se aplica un filtro
    cardsViewedInCurrentCategory = 0
    activeCategory = category
    
    // Calcular el total fijo de tarjetas en esta categoría
    totalCardsInCurrentCategory = cards.filter(card => {
      const cardCategory = card.dataset.category
      return category === "Todos" || cardCategory === category
    }).length
    
    cards.forEach((card) => {
      const cardCategory = card.dataset.category
      if (category === "Todos" || cardCategory === category) {
        // Resetear completamente las tarjetas que van a ser visibles
        card.style.display = 'block'
        card.style.transform = ''
        card.style.transition = ''
        card.style.opacity = '1'
        card.style.pointerEvents = 'auto'
        card.style.touchAction = 'none'
        card.classList.remove('removing', 'spring-back', 'dragging')
      } else {
        card.style.display = 'none'
      }
    })
    
    // Actualizar el array de tarjetas visibles
    visibleCards = cards.filter(card => card.style.display !== 'none')
    currentCardIndex = visibleCards.length - 1
    
    // Ocultar el empty state si hay tarjetas visibles
    if (visibleCards.length > 0) {
      emptyState.classList.remove('show')
    }
    
    updateProgress()
    
    // Pequeño delay para asegurar que el DragGesture se actualice correctamente
    setTimeout(() => {
      const currentCard = getCurrentCard()
      if (currentCard) {
        // Forzar que la tarjeta superior esté lista para drag
        currentCard.style.pointerEvents = 'auto'
        currentCard.style.touchAction = 'none'
      }
    }, 10)
  }

  // Función auxiliar para obtener la tarjeta actualmente visible
  function getCurrentCard() {
    return visibleCards[currentCardIndex]
  }

  // Función para forzar que las tarjetas sean dragables
  function ensureCardsAreDraggable() {
    const currentCard = getCurrentCard()
    if (currentCard) {
      currentCard.style.pointerEvents = 'auto'
      currentCard.style.touchAction = 'none'
      currentCard.style.cursor = 'grab'
      
      // Remover cualquier estado que pueda bloquear el drag
      currentCard.classList.remove('dragging', 'removing', 'spring-back')
    }
  }

  // Función para crear efecto de confetti al reiniciar
  function triggerConfetti() {
    // Confetti desde el centro con colores variados
    const count = 200
    const defaults = {
      origin: { y: 0.7 }
    }

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      })
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ['#a855f7', '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#ef4444']
    })
    
    fire(0.2, {
      spread: 60,
      colors: ['#a855f7', '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#ef4444']
    })
    
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
      colors: ['#a855f7', '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#ef4444']
    })
    
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
      colors: ['#a855f7', '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#ef4444']
    })
    
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
      colors: ['#a855f7', '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#ef4444']
    })
  }

  // Verificar periódicamente que las tarjetas estén dragables (solo en desarrollo)
  setInterval(() => {
    const currentCard = getCurrentCard()
    if (currentCard && currentCard.style.pointerEvents === 'none') {
      console.log('Detected blocked card, fixing...')
      ensureCardsAreDraggable()
    }
  }, 1000)

  // Configurar drag para cada tarjeta usando DragGesture
  cards.forEach((card, cardIndex) => {
    // Asegurar touch-action para dispositivos touch
    card.style.touchAction = 'none'
    
    // Click para ver detalles
    const infoBtn = card.querySelector('.info-btn')
    infoBtn?.addEventListener('click', (e) => {
      e.stopPropagation()
      const certId = card.dataset.id
      showModal(certId)
    })

    // Configurar DragGesture
    new DragGesture(card, ({ active, movement: [mx, my], velocity: [vx, vy], cancel }) => {
      // Solo permitir drag en la tarjeta superior (la última en el array de visibles)
      const currentCard = getCurrentCard()
      if (!currentCard || card !== currentCard) {
        cancel()
        return
      }

      if (active) {
        // Durante el drag
        card.classList.add('dragging')
        const rotation = (mx / window.innerWidth) * ROTATION_FACTOR
        
        card.style.transform = `translate(${mx}px, ${my}px) rotate(${rotation}deg)`

        // Mostrar indicadores basados en posición
        if (Math.abs(mx) > 50) {
          if (mx > 0) {
            card.classList.add('swiping-right')
            card.classList.remove('swiping-left')
          } else {
            card.classList.add('swiping-left')
            card.classList.remove('swiping-right')
          }
        } else {
          card.classList.remove('swiping-left', 'swiping-right')
        }
      } else {
        // Al soltar
        card.classList.remove('dragging', 'swiping-left', 'swiping-right')

        // Decidir si descartar o volver
        const shouldSwipe = Math.abs(mx) > SWIPE_THRESHOLD || Math.abs(vx) > VELOCITY_THRESHOLD

        if (shouldSwipe) {
          // Descartar la tarjeta
          const direction = mx > 0 ? 'right' : 'left'
          removeCard(card, direction, Math.abs(vx))
        } else {
          // Animación de "spring back" (volver a posición)
          card.classList.add('spring-back')
          card.style.transform = ''
          
          setTimeout(() => {
            card.classList.remove('spring-back')
          }, 600)
        }
      }
    })
  })

  function removeCard(card, direction, velocity = 0) {
    card.classList.add('removing')
    
    // Actualizar índice INMEDIATAMENTE para habilitar la siguiente tarjeta
    currentCardIndex--
    cardsViewed++ // Incrementar contador total de vistas
    cardsViewedInCurrentCategory++ // Incrementar contador de vistas en categoría actual
    updateProgress()
    
    // Calcular distancia con velocidad más controlada (más lenta)
    const baseDistance = window.innerWidth * 1.2  // Reducido de 1.5 a 1.2
    const velocityBoost = Math.abs(velocity) * 200  // Reducido de 500 a 200
    const distance = (direction === 'right' ? 1 : -1) * (baseDistance + velocityBoost)
    const rotation = (distance / window.innerWidth) * ROTATION_FACTOR
    
    card.style.transform = `
      translateX(${distance}px) 
      translateY(${Math.abs(distance) * 0.15}px)
      rotate(${rotation}deg)
    `
    card.style.opacity = '0'
    
    // Limpiar la tarjeta después de la animación
    setTimeout(() => {
      card.style.display = 'none'
      card.classList.remove('removing')
      
      // Actualizar el array de tarjetas visibles después de remover una
      visibleCards = cards.filter(card => card.style.display !== 'none')
      
      if (currentCardIndex < 0) {
        showEmptyState()
      }
    }, 800)
  }

  // Botones de control
  discardBtn?.addEventListener('click', () => {
    const currentCard = getCurrentCard()
    if (currentCard) {
      removeCard(currentCard, 'left', VELOCITY_THRESHOLD)
    }
  })

  keepBtn?.addEventListener('click', () => {
    const currentCard = getCurrentCard()
    if (currentCard) {
      removeCard(currentCard, 'right', VELOCITY_THRESHOLD)
    }
  })

  resetBtn?.addEventListener('click', () => {
    // Solo resetear las tarjetas de la categoría actualmente activa
    cards.forEach(card => {
      const cardCategory = card.dataset.category
      if (activeCategory === "Todos" || cardCategory === activeCategory) {
        // Solo resetear si la tarjeta pertenece a la categoría activa
        card.style.display = 'block'
        card.style.transform = ''
        card.style.transition = ''
        card.style.opacity = '1'
        card.classList.remove('removing', 'spring-back', 'dragging')
      }
    })
    
    // Reinicializar el array de tarjetas visibles
    visibleCards = cards.filter(card => card.style.display !== 'none')
    currentCardIndex = visibleCards.length - 1
    cardsViewed = 0 // Reset contador total de vistas
    cardsViewedInCurrentCategory = 0 // Reset contador de categoría actual
    // Recalcular el total fijo para la categoría actual
    totalCardsInCurrentCategory = cards.filter(card => {
      const cardCategory = card.dataset.category
      return activeCategory === "Todos" || cardCategory === activeCategory
    }).length
    emptyState.classList.remove('show')
    updateProgress()
    
    // ¡Efecto de confetti! 🎉
    triggerConfetti()
    
    // Forzar un pequeño delay para asegurar que el DOM se actualice completamente
    setTimeout(() => {
      // Verificar que las tarjetas estén realmente disponibles para drag
      const currentCard = getCurrentCard()
      if (currentCard) {
        // Asegurar que la tarjeta superior tenga los estilos correctos
        currentCard.style.pointerEvents = 'auto'
        currentCard.style.touchAction = 'none'
      }
    }, 50)
  })

  // Modal - Cargar información en estructura fija
  function showModal(certId) {
    const cert = certifications.find(c => c.id === certId)
    if (!cert) return
    
    const previewImage = cert.imagePreview || cert.image
    
    // 1. Hero - Imagen del certificado
    const modalHero = document.getElementById('modal-hero')
    const modalCertPreview = document.getElementById('modal-cert-preview')
    modalHero.style.background = `linear-gradient(135deg, ${cert.color}20, ${cert.color}05)`
    modalCertPreview.src = previewImage
    modalCertPreview.alt = cert.title
    
    // 2. Información principal
    const modalCategoryIcon = document.getElementById('modal-category-icon')
    const modalCategoryText = document.getElementById('modal-category-text')
    const modalCategoryBadge = document.getElementById('modal-category-badge')
    const modalTitle = document.getElementById('modal-title')
    const modalIssuer = document.getElementById('modal-issuer')
    const modalDate = document.getElementById('modal-date')
    
    // Badge de categoría
    modalCategoryIcon.innerHTML = getCategoryIcon(cert.category)
    modalCategoryText.textContent = cert.category
    modalCategoryBadge.style.background = `${cert.color}15`
    modalCategoryBadge.style.borderColor = `${cert.color}40`
    modalCategoryBadge.style.color = cert.color
    
    // Título, issuer y fecha
    modalTitle.textContent = cert.title
    modalIssuer.textContent = cert.issuer
    modalDate.textContent = cert.date
    
    // 3. Descripción
    const modalDescription = document.getElementById('modal-description')
    modalDescription.textContent = cert.description
    
    // 4. Skills - Limpiar y crear badges
    const modalSkillsGrid = document.getElementById('modal-skills-grid')
    modalSkillsGrid.innerHTML = '' // Limpiar skills anteriores
    
    cert.skills.forEach(skill => {
      const skillBadge = document.createElement("span")
      skillBadge.className = "modal-skill-badge"
      skillBadge.style.borderColor = `${cert.color}25`
      skillBadge.style.background = `${cert.color}08`
      skillBadge.style.color = cert.color
      skillBadge.textContent = skill
      modalSkillsGrid.appendChild(skillBadge)
    })
    
    // 5. Botón de verificar
    const modalVerifyBtn = document.getElementById('modal-verify-btn')
    const modalVerifyIcon = document.getElementById('modal-verify-icon')
    const modalVerifyText = document.getElementById('modal-verify-text')
    const modalVerifyPath = modalVerifyIcon.querySelector('path')
    
    if (cert.verifyUrl) {
      modalVerifyBtn.href = cert.verifyUrl
      modalVerifyBtn.style.background = `linear-gradient(135deg, ${cert.color}, ${adjustColorBrightness(cert.color, -15)})`
      modalVerifyBtn.style.display = 'flex'
      
      // Icono y texto según el tipo de URL
      const isPDF = cert.verifyUrl.startsWith('/certificates/pdf/')
      modalVerifyPath.setAttribute("d", isPDF 
        ? 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' 
        : 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z')
      modalVerifyText.textContent = isPDF 
        ? 'Ver Certificado Completo' 
        : 'Verificar Certificación'
    } else {
      modalVerifyBtn.style.display = 'none'
    }
    
    // Mostrar modal
    modal.classList.add('show')
    document.body.style.overflow = 'hidden'
  }

  function adjustColorBrightness(color, percent) {
    // Función auxiliar para ajustar el brillo de un color hexadecimal
    const num = parseInt(color.replace('#', ''), 16)
    const amt = Math.round(2.55 * percent)
    const R = (num >> 16) + amt
    const G = (num >> 8 & 0x00FF) + amt
    const B = (num & 0x0000FF) + amt
    return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255))
      .toString(16).slice(1)
  }

  function escapeHTML(str) {
    // Función auxiliar para escapar HTML y prevenir problemas de parseo
    if (!str) return ''
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
  }

  function getCategoryIcon(category) {
    const icons = {
      "Cloud & DevOps": `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>`,
      "Data & AI": `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>`,
      "Backend": `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>`,
      "Design": `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>`,
      "Metodologías": `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>`,
      "Idiomas": `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>`
    }
    return icons[category] || `<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`
  }

  modalClose?.addEventListener('click', () => {
    modal.classList.remove('show')
    document.body.style.overflow = ''
  })

  modal?.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
      modal.classList.remove('show')
      document.body.style.overflow = ''
    }
  })

  function showEmptyState() {
    emptyState.classList.add('show')
  }

  function updateProgress() {
    // Calcular progreso basado en el total fijo de la categoría actual
    const progress = totalCardsInCurrentCategory > 0 ? (cardsViewedInCurrentCategory / totalCardsInCurrentCategory) * 100 : 0
    
    // Actualizar elementos desktop
    if (viewedCount) viewedCount.textContent = cardsViewedInCurrentCategory
    if (totalCount) totalCount.textContent = totalCardsInCurrentCategory
    if (progressBar) progressBar.style.width = `${progress}%`
    
    // Actualizar elementos móviles
    if (mobileViewedCount) mobileViewedCount.textContent = cardsViewedInCurrentCategory
    if (mobileTotalCount) mobileTotalCount.textContent = totalCardsInCurrentCategory
    if (mobileProgressBar) mobileProgressBar.style.width = `${progress}%`
  }

  function initMobileScrollIndicators() {
    if (!mobileCategoriesList || !scrollLeftIndicator || !scrollRightIndicator) return

    function updateScrollIndicators() {
      const { scrollLeft, scrollWidth, clientWidth } = mobileCategoriesList
      
      // Mostrar/ocultar indicador izquierdo
      scrollLeftIndicator.style.opacity = scrollLeft > 10 ? '1' : '0'
      
      // Mostrar/ocultar indicador derecho
      scrollRightIndicator.style.opacity = scrollLeft < scrollWidth - clientWidth - 10 ? '1' : '0'
    }

    // Actualizar indicadores al cargar
    updateScrollIndicators()

    // Actualizar indicadores al hacer scroll
    mobileCategoriesList.addEventListener('scroll', updateScrollIndicators)

    // Actualizar indicadores al redimensionar
    window.addEventListener('resize', updateScrollIndicators)
  }
})

