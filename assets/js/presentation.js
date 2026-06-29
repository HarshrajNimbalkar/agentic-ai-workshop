// presentation.js - Core Slide Loader and Reveal.js Initializer

window.Presentation = {
  parts: ['slides/part1.html', 'slides/part2.html', 'slides/part3.html', 'slides/part4.html', 'slides/part5.html', 'slides/part6.html'],
  
  async init() {
    try {
      await this.loadAllSlides();
      await this.initReveal();
      // Dispatch event that presentation is ready
      document.dispatchEvent(new CustomEvent('presentationReady'));
    } catch (error) {
      console.error('Failed to load slides:', error);
      this.displayErrorOverlay(error);
    }
  },

  async loadAllSlides() {
    const slidesContainer = document.querySelector('.reveal .slides');
    if (!slidesContainer) throw new Error('Slides container .reveal .slides not found in DOM.');

    // Reset container
    slidesContainer.innerHTML = '';

    for (const partPath of this.parts) {
      try {
        const response = await fetch(`${partPath}?v=${Date.now()}`, { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const htmlText = await response.text();
        
        // Create a temporary container to parse HTML
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = htmlText;

        // Append all section children
        const sections = tempDiv.querySelectorAll('section');
        if (sections.length === 0) {
          // If no section wrappers exist, wrap the entire file text in a section
          const wrapperSection = document.createElement('section');
          wrapperSection.innerHTML = htmlText;
          slidesContainer.appendChild(wrapperSection);
        } else {
          sections.forEach(sec => {
            slidesContainer.appendChild(sec.cloneNode(true));
          });
        }
      } catch (err) {
        // If fetch fails, check if we're running locally via file://
        if (window.location.protocol === 'file:') {
          throw new Error(
            `CORS restriction: To load presentation slides, you must run a local server.\n\n` +
            `Please run:\n` +
            `1. npm install\n` +
            `2. npm run dev\n\n` +
            `Or use Python:\n` +
            `python3 -m http.server 8000`
          );
        }
        throw err;
      }
    }
  },

  initReveal() {
    // Reveal.js configuration
    return Reveal.initialize({
      controls: false,
      progress: false,
      history: true,
      center: false,
      transition: 'slide',
      transitionSpeed: 'default',
      backgroundTransition: 'fade',
      
      // Accessibility & control
      keyboard: true,
      touch: true,
      mouseWheel: false,
      overview: true,

      // Plugins
      plugins: [ RevealNotes ]
    });
  },

  displayErrorOverlay(error) {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.inset = '0';
    overlay.style.backgroundColor = '#0B1020';
    overlay.style.color = '#FFFFFF';
    overlay.style.zIndex = '9999';
    overlay.style.display = 'flex';
    overlay.style.flexDirection = 'column';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.padding = '2rem';
    overlay.style.fontFamily = 'monospace';
    overlay.style.textAlign = 'center';

    overlay.innerHTML = `
      <div style="max-width: 600px; padding: 2rem; background: rgba(255,255,255,0.02); border: 1px solid #EF4444; border-radius: 12px; box-shadow: 0 4px 24px rgba(239, 68, 68, 0.2)">
        <h2 style="color: #EF4444; font-family: sans-serif; margin-bottom: 1.5rem;">Cross-Origin (CORS) Security Block</h2>
        <p style="color: #CBD5E1; font-size: 1rem; line-height: 1.6; text-align: left; white-space: pre-wrap; font-family: monospace;">${error.message}</p>
        <div style="margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 1rem;">
          <small style="color: #64748B;">Antigravity Presentation System</small>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Let Reveal.js script load, then initialize
  if (typeof Reveal !== 'undefined') {
    Presentation.init();
  } else {
    // Retry in 100ms if script is still loading
    const checkInterval = setInterval(() => {
      if (typeof Reveal !== 'undefined') {
        clearInterval(checkInterval);
        Presentation.init();
      }
    }, 100);
  }
});
