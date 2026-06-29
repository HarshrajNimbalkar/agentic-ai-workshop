// diagrams.js - Interactive SVG path drawing and nodes glow controllers

window.PresentationDiagrams = {
  init() {
    this.bindEvents();
    this.initCurrentSlideSVG();
  },

  bindEvents() {
    // Whenever the slide changes, initialize SVGs in the current slide
    Reveal.on('slidechanged', (event) => {
      this.resetAllSVGs();
      this.animateSlideSVG(event.currentSlide);
    });

    // Handle fragments inside slides that might toggle SVG states
    Reveal.on('fragmentshown', (event) => {
      const activeFragment = event.fragment;
      const targetSvgNodeId = activeFragment.getAttribute('data-svg-target');
      if (targetSvgNodeId) {
        this.activateSvgNode(targetSvgNodeId);
      }
    });

    Reveal.on('fragmenthidden', (event) => {
      const activeFragment = event.fragment;
      const targetSvgNodeId = activeFragment.getAttribute('data-svg-target');
      if (targetSvgNodeId) {
        this.deactivateSvgNode(targetSvgNodeId);
      }
    });
  },

  initCurrentSlideSVG() {
    // Initial slide trigger
    const activeSlide = Reveal.getCurrentSlide();
    if (activeSlide) {
      this.animateSlideSVG(activeSlide);
    }
  },

  animateSlideSVG(slide) {
    // Find all paths marked for automatic drawing
    const paths = slide.querySelectorAll('.svg-animate-path');
    paths.forEach(path => {
      const length = path.getTotalLength();
      // Set properties dynamically to draw perfectly
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      
      // Force a reflow
      path.getBoundingClientRect();

      // Apply transition
      const duration = path.getAttribute('data-duration') || '1.8s';
      const delay = path.getAttribute('data-delay') || '0s';
      path.style.transition = `stroke-dashoffset ${duration} cubic-bezier(0.4, 0, 0.2, 1) ${delay}`;
      path.style.strokeDashoffset = '0';
    });

    // Pulsing nodes triggers
    const nodes = slide.querySelectorAll('.svg-interactive-node');
    nodes.forEach((node, index) => {
      const delay = index * 150;
      setTimeout(() => {
        node.classList.add('activated');
      }, delay);
    });
  },

  resetAllSVGs() {
    const slides = Reveal.getSlides();
    slides.forEach(slide => {
      const paths = slide.querySelectorAll('.svg-animate-path');
      paths.forEach(path => {
        path.style.transition = 'none';
        path.style.strokeDashoffset = path.getTotalLength();
      });

      const nodes = slide.querySelectorAll('.svg-interactive-node');
      nodes.forEach(node => {
        node.classList.remove('activated');
      });
    });
  },

  activateSvgNode(id) {
    const element = document.getElementById(id);
    if (element) {
      element.classList.add('activated', 'highlighted');
    }
  },

  deactivateSvgNode(id) {
    const element = document.getElementById(id);
    if (element) {
      element.classList.remove('activated', 'highlighted');
    }
  }
};

document.addEventListener('presentationReady', () => {
  PresentationDiagrams.init();
});
