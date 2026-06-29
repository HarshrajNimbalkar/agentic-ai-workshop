// navigation.js - Navigation controllers, TOC generator, Fullscreen, and state management

window.PresentationNavigation = {
  init() {
    this.cacheDOM();
    this.bindEvents();
    this.generateTOC();
    this.updateProgress();
  },

  cacheDOM() {
    this.progressBar = document.getElementById('custom-progress-bar');
    this.currentSlideEl = document.getElementById('current-slide-num');
    this.totalSlidesEl = document.getElementById('total-slides-num');
    this.sectionIndicator = document.getElementById('section-title');
    
    // TOC
    this.tocPanel = document.getElementById('toc-panel');
    this.tocList = document.getElementById('toc-list');
    this.tocToggle = document.getElementById('toc-toggle');
    this.tocClose = document.getElementById('toc-close');
    this.backdrop = document.getElementById('overlay-backdrop');
    
    // Footer Controls
    this.btnPrev = document.getElementById('btn-prev');
    this.btnNext = document.getElementById('btn-next');
    this.btnHome = document.getElementById('btn-home');
    this.btnFullscreen = document.getElementById('btn-fullscreen');
  },

  bindEvents() {
    // Reveal slide changes
    Reveal.on('slidechanged', () => this.updateProgress());
    Reveal.on('fragmentshown', () => this.updateProgress());
    Reveal.on('fragmenthidden', () => this.updateProgress());

    // Click events
    if (this.btnPrev) this.btnPrev.addEventListener('click', () => Reveal.prev());
    if (this.btnNext) this.btnNext.addEventListener('click', () => Reveal.next());
    if (this.btnHome) this.btnHome.addEventListener('click', () => Reveal.slide(0));
    
    if (this.btnFullscreen) {
      this.btnFullscreen.addEventListener('click', () => this.toggleFullscreen());
    }

    if (this.tocToggle) this.tocToggle.addEventListener('click', () => this.toggleTOC(true));
    if (this.tocClose) this.tocClose.addEventListener('click', () => this.toggleTOC(false));
    if (this.backdrop) this.backdrop.addEventListener('click', () => this.toggleTOC(false));

    // Custom Key Listeners
    document.addEventListener('keydown', (e) => {
      if (e.key === 'm' || e.key === 'M') {
        this.toggleTOC();
      }
      if (e.key === 'f' || e.key === 'F') {
        // Prevent default browser search behavior
        e.preventDefault();
        this.toggleFullscreen();
      }
    });
  },

  generateTOC() {
    if (!this.tocList) return;
    this.tocList.innerHTML = '';
    
    const slides = Reveal.getSlides();
    slides.forEach((slide, idx) => {
      // Find main heading of this slide
      const heading = slide.querySelector('h1, h2, h3');
      const titleText = heading ? heading.textContent : `Slide ${idx + 1}`;
      
      // Determine section/part name if slide has metadata
      const section = slide.getAttribute('data-section') || 'Introduction';

      const li = document.createElement('li');
      li.className = 'toc-item';
      li.setAttribute('data-slide-index', idx);
      li.innerHTML = `
        <p>${section}</p>
        <h4>${titleText}</h4>
      `;

      li.addEventListener('click', () => {
        Reveal.slide(idx);
        this.toggleTOC(false);
      });

      this.tocList.appendChild(li);
    });
  },

  updateProgress() {
    const indices = Reveal.getIndices();
    const slides = Reveal.getSlides();
    const totalSlides = slides ? slides.length : 0;
    const currentSlideIndex = indices && typeof indices.h === 'number' && !isNaN(indices.h) ? indices.h : 0;

    // Update Counter
    if (this.currentSlideEl) this.currentSlideEl.textContent = totalSlides > 0 ? currentSlideIndex + 1 : 0;
    if (this.totalSlidesEl) this.totalSlidesEl.textContent = totalSlides;

    // Update Progress Bar
    const progressPercent = totalSlides > 1 ? (currentSlideIndex / (totalSlides - 1)) * 100 : 0;
    if (this.progressBar) {
      this.progressBar.style.width = `${progressPercent}%`;
    }

    // Update Current Section
    const activeSlide = Reveal.getCurrentSlide();
    if (activeSlide && this.sectionIndicator) {
      const sectionName = activeSlide.getAttribute('data-section') || 'Agentic AI Workshop';
      this.sectionIndicator.textContent = sectionName;
    }

    // Update active slide class in TOC
    const tocItems = document.querySelectorAll('.toc-item');
    tocItems.forEach(item => {
      const slideIdx = parseInt(item.getAttribute('data-slide-index'), 10);
      if (slideIdx === currentSlideIndex) {
        item.classList.add('active');
        item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else {
        item.classList.remove('active');
      }
    });
  },

  toggleTOC(show) {
    if (!this.tocPanel) return;
    const isShowing = show !== undefined ? show : !this.tocPanel.classList.contains('active');
    
    if (isShowing) {
      this.tocPanel.classList.add('active');
      if (this.backdrop) this.backdrop.classList.add('active');
    } else {
      this.tocPanel.classList.remove('active');
      if (this.backdrop) this.backdrop.classList.remove('active');
    }
  },

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  }
};

document.addEventListener('presentationReady', () => {
  PresentationNavigation.init();
});

// Global Copy to Clipboard utility for prompt cards
window.copyToClipboard = (btn, textSelector) => {
  const card = btn.closest('.presentation-card');
  const textEl = card ? card.querySelector(textSelector) : null;
  if (textEl) {
    let text = textEl.textContent.trim();
    // Strip outer double quotes if present
    if (text.startsWith('"') && text.endsWith('"')) {
      text = text.substring(1, text.length - 1);
    }
    
    navigator.clipboard.writeText(text).then(() => {
      // Temporary success state feedback
      const originalHTML = btn.innerHTML;
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
      btn.classList.add('copied');
      
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.classList.remove('copied');
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy prompt text: ', err);
    });
  }
};

