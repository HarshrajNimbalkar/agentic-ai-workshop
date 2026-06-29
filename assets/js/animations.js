// animations.js - Coordinates custom CSS/Reveal transition triggers and hover states

window.PresentationAnimations = {
  init() {
    this.bindEvents();
    this.initCurrentSlideState();
  },

  bindEvents() {
    Reveal.on('slidechanged', (event) => {
      // Clean up previous slide classes
      if (event.previousSlide) {
        event.previousSlide.classList.remove('visible');
      }
      
      // Trigger animations for the new active slide
      if (event.currentSlide) {
        // Simple delay to let layout settle before playing transitions
        setTimeout(() => {
          event.currentSlide.classList.add('visible');
        }, 100);
      }
    });

    // Handle interactive cards hover effect dynamically if needed
    const hoverCards = document.querySelectorAll('.presentation-card');
    hoverCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-4px)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
      });
    });
  },

  initCurrentSlideState() {
    const currentSlide = Reveal.getCurrentSlide();
    if (currentSlide) {
      currentSlide.classList.add('visible');
    }
  }
};

document.addEventListener('presentationReady', () => {
  PresentationAnimations.init();
});
