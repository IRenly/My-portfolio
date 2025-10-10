// Script simplificado sin imports - para funcionar directamente en el navegador
console.log('🎬 Cargando scroll reveal simple...');

// Función para inicializar animaciones simples
function initScrollReveal() {
  console.log('🎬 Inicializando animaciones scroll reveal...');
  
  // Verificar si GSAP está disponible
  if (typeof gsap === 'undefined') {
    console.log('⚠️ GSAP no está disponible, cargando...');
    loadGSAP().then(() => {
      initScrollReveal();
    });
    return;
  }
  
  // Detectar si es móvil
  const isMobile = window.innerWidth < 768;
  
  // Configuración global de ScrollTrigger
  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.defaults({
      toggleActions: "play none none reverse",
      start: isMobile ? "top 90%" : "top 85%",
      end: "bottom 15%",
      scrub: false,
      markers: false,
      refreshPriority: -1
    });
  }
  
  // Configuración de performance
  gsap.config({
    force3D: true,
    nullTargetWarn: false
  });
  
  // Inicializar animaciones
  initSectionAnimations();
  initTitleAnimations();
  initCardAnimations();
  initBadgeAnimations();
  initTechAnimations();
  initCertificationAnimations();
  
  console.log('✅ Animaciones scroll reveal inicializadas');
}

// Función para cargar GSAP dinámicamente
function loadGSAP() {
  return new Promise((resolve) => {
    // Cargar GSAP
    const gsapScript = document.createElement('script');
    gsapScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js';
    gsapScript.onload = () => {
      // Cargar ScrollTrigger
      const stScript = document.createElement('script');
      stScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js';
      stScript.onload = () => {
        gsap.registerPlugin(ScrollTrigger);
        resolve();
      };
      document.head.appendChild(stScript);
    };
    document.head.appendChild(gsapScript);
  });
}

// Función para manejar resize
function handleResize() {
  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }
}

// Funciones de animación
function initSectionAnimations() {
  if (typeof gsap === 'undefined') return;
  
  // Animar secciones principales
  gsap.utils.toArray('section').forEach((section, index) => {
    if (section.id === 'certificaciones') return; // Saltar certificaciones
    
    gsap.fromTo(section, 
      { 
        opacity: 0, 
        y: 50,
        scale: 0.98
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });
}

function initTitleAnimations() {
  if (typeof gsap === 'undefined') return;
  
  // Animar títulos
  gsap.utils.toArray('h1, h2, h3').forEach((title, index) => {
    gsap.fromTo(title, 
      { 
        opacity: 0, 
        y: 30,
        scale: 0.95
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "power2.out",
        delay: index * 0.1,
        scrollTrigger: {
          trigger: title,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });
}

function initCardAnimations() {
  if (typeof gsap === 'undefined') return;
  
  // Animar tarjetas
  gsap.utils.toArray('.card, .tech-card').forEach((card, index) => {
    gsap.fromTo(card, 
      { 
        opacity: 0, 
        y: 30,
        scale: 0.95
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "power2.out",
        delay: index * 0.1,
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });
}

function initBadgeAnimations() {
  if (typeof gsap === 'undefined') return;
  
  // Animar badges (excluir los del hero)
  gsap.utils.toArray('.badge, .tech-badge').forEach((badge, index) => {
    // Saltar badges que están en el hero
    if (badge.closest('#inicio')) return;
    
    gsap.fromTo(badge, 
      { 
        opacity: 0, 
        y: 20,
        scale: 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: "back.out(1.7)",
        delay: index * 0.05,
        scrollTrigger: {
          trigger: badge,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });
}

function initTechAnimations() {
  if (typeof gsap === 'undefined') return;
  
  // Primera fila (izquierda a derecha)
  gsap.fromTo('.technologies-marquee', 
    { 
      opacity: 0, 
      y: 30,
      scale: 0.95
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '.technologies-marquee',
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    }
  );

  // Segunda fila (derecha a izquierda) - animación con delay
  gsap.fromTo('.marquee-wrapper:not(.technologies-marquee)', 
    { 
      opacity: 0, 
      y: 30,
      scale: 0.95
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.3,
      scrollTrigger: {
        trigger: '.marquee-wrapper:not(.technologies-marquee)',
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    }
  );
}

function initCertificationAnimations() {
  // NO ANIMAR NADA en certificaciones para evitar lag completamente
  // Las certificaciones aparecerán sin animaciones, como estaban originalmente
  console.log('⚠️ Animaciones de certificaciones deshabilitadas para evitar lag');
}

// Exponer funciones globalmente
window.initScrollReveal = initScrollReveal;
window.handleResize = handleResize;
