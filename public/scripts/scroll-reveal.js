import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registrar el plugin ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Configuración global de GSAP
gsap.config({
  nullTargetWarn: false,
  trialWarn: false
});

// Función principal para inicializar todas las animaciones
export function initScrollReveal() {
  console.log('🎬 Inicializando animaciones scroll reveal...');

  // Detectar si es móvil
  const isMobile = window.innerWidth < 768;
  
  // Configuración global de ScrollTrigger
  ScrollTrigger.defaults({
    toggleActions: "play none none reverse",
    start: isMobile ? "top 90%" : "top 85%",
    end: "bottom 15%",
    scrub: false,
    markers: false, // Cambiar a true para debug
    refreshPriority: -1 // Optimización de performance
  });

  // Configuración de performance
  gsap.config({
    force3D: true,
    nullTargetWarn: false
  });

  // 1. ANIMACIONES DE SECCIONES PRINCIPALES
  initSectionAnimations();
  
  // 2. ANIMACIONES DE TÍTULOS
  initTitleAnimations();
  
  // 3. ANIMACIONES DE TARJETAS
  initCardAnimations();
  
  // 4. ANIMACIONES DE BADGES Y ELEMENTOS PEQUEÑOS
  initBadgeAnimations();
  
  // 5. ANIMACIONES DE TECNOLOGÍAS
  initTechAnimations();
  
  // 6. ANIMACIONES DE PROYECTOS
  initProjectAnimations();
  
  // 7. ANIMACIONES DE CERTIFICACIONES
  initCertificationAnimations();
  
  // 8. ANIMACIONES DE ABOUT ME
  initAboutMeAnimations();

  console.log('✅ Animaciones scroll reveal inicializadas');
}

// 1. ANIMACIONES DE SECCIONES PRINCIPALES
function initSectionAnimations() {
  // Experiencia
  gsap.fromTo('#experiencia', 
    { 
      opacity: 0, 
      y: 60,
      scale: 0.95
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '#experiencia',
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    }
  );

  // Proyectos
  gsap.fromTo('#proyectos', 
    { 
      opacity: 0, 
      y: 60,
      scale: 0.95
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '#proyectos',
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    }
  );

  // Sobre mí
  gsap.fromTo('#sobre-mi', 
    { 
      opacity: 0, 
      y: 60,
      scale: 0.95
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '#sobre-mi',
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    }
  );

  // Certificaciones - ANIMACIÓN REMOVIDA para eliminar lag
}

// 2. ANIMACIONES DE TÍTULOS
function initTitleAnimations() {
  // Títulos principales con efecto de escritura (excluyendo Hero)
  gsap.utils.toArray('h2').forEach((title, index) => {
    // Saltar animaciones en el Hero (sección inicio)
    const heroSection = document.querySelector('#inicio');
    if (heroSection && heroSection.contains(title)) {
      return;
    }
    
    gsap.fromTo(title, 
      { 
        opacity: 0, 
        y: 30,
        rotationX: -15
      },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 0.8,
        ease: "back.out(1.7)",
        delay: index * 0.1,
        scrollTrigger: {
          trigger: title,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Subtítulos y descripciones (excluyendo Hero)
  gsap.utils.toArray('p').forEach((paragraph, index) => {
    // Saltar animaciones en el Hero (sección inicio)
    const heroSection = document.querySelector('#inicio');
    if (heroSection && heroSection.contains(paragraph)) {
      return;
    }
    
    if (paragraph.textContent && paragraph.textContent.length > 20) {
      gsap.fromTo(paragraph, 
        { 
          opacity: 0, 
          y: 20
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          delay: 0.2,
          scrollTrigger: {
            trigger: paragraph,
            start: "top 90%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  });
}

// 3. ANIMACIONES DE TARJETAS
function initCardAnimations() {
  // Tarjetas de experiencia
  gsap.utils.toArray('.experience-item').forEach((card, index) => {
    gsap.fromTo(card, 
      { 
        opacity: 0, 
        y: 40,
        scale: 0.9,
        rotationY: -10
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationY: 0,
        duration: 0.8,
        ease: "power2.out",
        delay: index * 0.15,
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Tarjetas de proyectos
  gsap.utils.toArray('.project-card').forEach((card, index) => {
    gsap.fromTo(card, 
      { 
        opacity: 0, 
        y: 40,
        scale: 0.9,
        rotationX: -5
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        duration: 0.8,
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

// 4. ANIMACIONES DE BADGES Y ELEMENTOS PEQUEÑOS
function initBadgeAnimations() {
  // Badges de tecnologías (excluyendo Hero)
  gsap.utils.toArray('.tech-badge').forEach((badge, index) => {
    // Saltar animaciones en el Hero (sección inicio)
    const heroSection = document.querySelector('#inicio');
    if (heroSection && heroSection.contains(badge)) {
      return;
    }
    
    gsap.fromTo(badge, 
      { 
        opacity: 0, 
        scale: 0,
        rotation: -180
      },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.5,
        ease: "back.out(1.7)",
        delay: index * 0.05,
        scrollTrigger: {
          trigger: badge,
          start: "top 90%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Badges de categorías
  gsap.utils.toArray('.category-badge').forEach((badge, index) => {
    gsap.fromTo(badge, 
      { 
        opacity: 0, 
        x: -30,
        scale: 0.8
      },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.6,
        ease: "power2.out",
        delay: index * 0.08,
        scrollTrigger: {
          trigger: badge,
          start: "top 90%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });
}

// 5. ANIMACIONES DE TECNOLOGÍAS (AMBAS FILAS)
function initTechAnimations() {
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
      delay: 0.3, // Delay para que aparezca después de la primera
      scrollTrigger: {
        trigger: '.marquee-wrapper:not(.technologies-marquee)',
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    }
  );
}

// 6. ANIMACIONES DE PROYECTOS
function initProjectAnimations() {
  // Contenedor de proyectos
  gsap.fromTo('.projects-grid', 
    { 
      opacity: 0, 
      y: 50
    },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '.projects-grid',
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    }
  );

  // Proyectos individuales
  gsap.utils.toArray('.project-item').forEach((project, index) => {
    gsap.fromTo(project, 
      { 
        opacity: 0, 
        y: 40,
        scale: 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "power2.out",
        delay: index * 0.1,
        scrollTrigger: {
          trigger: project,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });
}

// 7. ANIMACIONES DE CERTIFICACIONES (DESHABILITADAS - sin lag)
function initCertificationAnimations() {
  // NO ANIMAR NADA en certificaciones para evitar lag completamente
  // Las certificaciones aparecerán sin animaciones, como estaban originalmente
}

// 8. ANIMACIONES DE ABOUT ME
function initAboutMeAnimations() {
  // Contenido de About Me
  gsap.fromTo('.about-me-content', 
    { 
      opacity: 0, 
      x: -50,
      scale: 0.95
    },
    {
      opacity: 1,
      x: 0,
      scale: 1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '.about-me-content',
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    }
  );

  // Imagen de About Me
  gsap.fromTo('article img', 
    { 
      opacity: 0, 
      x: 50,
      scale: 0.95,
      rotation: 5
    },
    {
      opacity: 1,
      x: 0,
      scale: 1,
      rotation: 3, // Mantener la rotación final
      duration: 1,
      ease: "power2.out",
      delay: 0.2,
      scrollTrigger: {
        trigger: 'article img',
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    }
  );
}

// Función para refrescar ScrollTrigger (útil después de cambios dinámicos)
export function refreshScrollTrigger() {
  ScrollTrigger.refresh();
}

// Función para limpiar ScrollTrigger (útil para cleanup)
export function killScrollTrigger() {
  ScrollTrigger.killAll();
}

// Función para manejar resize y optimizar en móvil
export function handleResize() {
  const isMobile = window.innerWidth < 768;
  
  // En móvil, reducir la complejidad de las animaciones
  if (isMobile) {
    gsap.set('.project-item', { clearProps: 'all' });
    // No limpiar cert-card, tech-icon ni tech-badge ya que no los animamos individualmente
  }
  
  // Refrescar ScrollTrigger después del resize
  ScrollTrigger.refresh();
}

// Inicializar automáticamente cuando el DOM esté listo
if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    // Pequeño delay para asegurar que todos los elementos estén renderizados
    setTimeout(() => {
      initScrollReveal();
    }, 100);
  });
}
