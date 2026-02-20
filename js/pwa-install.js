/**
 * PWA Install Prompt Manager
 * Handles the "Install App" prompt and user interactions
 */

class PWAInstallManager {
  constructor() {
    this.deferredPrompt = null;
    this.installButton = null;
    this.installModal = null;
    this.isInstalled = false;
    
    this.init();
  }

  init() {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      this.isInstalled = true;
      return;
    }

    // Create install modal UI
    this.createInstallModal();

    // Listen for install prompt
    window.addEventListener('beforeinstallprompt', (e) => this.onBeforeInstallPrompt(e));

    // Listen for successful installation
    window.addEventListener('appinstalled', () => this.onAppInstalled());

    // Check if we should show the prompt based on user behavior
    this.schedulePromptDisplay();
  }

  createInstallModal() {
    // Modal HTML
    const modalHTML = `
      <div id="pwa-install-modal" class="pwa-install-modal" style="display: none;">
        <div class="pwa-install-overlay"></div>
        <div class="pwa-install-content">
          <button class="pwa-install-close" aria-label="Close install prompt">&times;</button>
          
          <div class="pwa-install-icon">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="64" height="64" rx="8" fill="#5a0a0a"/>
              <text x="32" y="42" font-size="32" font-weight="bold" fill="white" text-anchor="middle" font-family="sans-serif">GK</text>
            </svg>
          </div>
          
          <h2 class="pwa-install-title">GKSS2026SUMMIT APP</h2>
          <p class="pwa-install-subtitle">Install on your device</p>
          
          <div class="pwa-install-benefits">
            <div class="pwa-benefit">
              <span class="pwa-benefit-icon">📱</span>
              <span>Quick access from home screen</span>
            </div>
            <div class="pwa-benefit">
              <span class="pwa-benefit-icon">⚡</span>
              <span>Works offline</span>
            </div>
            <div class="pwa-benefit">
              <span class="pwa-benefit-icon">🚀</span>
              <span>Full screen experience</span>
            </div>
          </div>
          
          <div class="pwa-install-actions">
            <button id="pwa-install-btn" class="pwa-install-primary">Install App</button>
            <button id="pwa-install-dismiss" class="pwa-install-secondary">Not now</button>
          </div>
          
          <p class="pwa-install-footer">You can always install later from your browser menu</p>
        </div>
      </div>
    `;

    // Inject modal into DOM
    const container = document.querySelector('body');
    container.insertAdjacentHTML('beforeend', modalHTML);

    // Cache references
    this.installModal = document.getElementById('pwa-install-modal');
    this.installButton = document.getElementById('pwa-install-btn');

    // Event listeners
    this.installButton.addEventListener('click', () => this.promptInstall());
    document.getElementById('pwa-install-dismiss').addEventListener('click', () => this.dismissPrompt());
    document.querySelector('.pwa-install-close').addEventListener('click', () => this.dismissPrompt());
    document.querySelector('.pwa-install-overlay').addEventListener('click', () => this.dismissPrompt());
  }

  onBeforeInstallPrompt(e) {
    // Prevent the mini-infobar from appearing
    e.preventDefault();
    
    // Store the event for later use
    this.deferredPrompt = e;
    
    // Check if user dismissed recently
    if (!this.wasRecentlyDismissed()) {
      // Schedule display after user interaction
      this.schedulePromptDisplay();
    }
  }

  schedulePromptDisplay() {
    // Show prompt after 15 seconds or on scroll
    let scrollTriggered = false;
    
    const onScroll = () => {
      window.removeEventListener('scroll', onScroll);
      scrollTriggered = true;
      if (this.deferredPrompt && !this.isInstalled) {
        this.showPrompt();
      }
    };

    const timeoutId = setTimeout(() => {
      if (this.deferredPrompt && !this.isInstalled && !scrollTriggered) {
        this.showPrompt();
      }
    }, 15000);

    window.addEventListener('scroll', onScroll);
  }

  showPrompt() {
    // Add animation class
    this.installModal.classList.add('show');
    this.installModal.style.display = 'flex';
    
    // Focus on install button for accessibility
    this.installButton.focus();
    
    // Announce to screen readers
    this.announceToScreenReader('Install GKSS Summit app available. Select Install App button to proceed.');
  }

  promptInstall() {
    if (!this.deferredPrompt) {
      return;
    }

    // Trigger the install prompt
    this.deferredPrompt.prompt();
    
    // Add loading state
    this.installButton.disabled = true;
    this.installButton.textContent = 'Installing...';

    // Check user choice
    this.deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        // User accepted
        this.onAppInstalled();
      } else {
        // User dismissed
        this.dismissPrompt();
        this.recordDismissal();
      }
      
      // Clear the flag
      this.deferredPrompt = null;
    });
  }

  dismissPrompt() {
    this.installModal.classList.remove('show');
    setTimeout(() => {
      this.installModal.style.display = 'none';
    }, 300);
    
    this.recordDismissal();
  }

  onAppInstalled() {
    this.isInstalled = true;
    
    // Close modal
    this.dismissPrompt();
    
    // Announce success
    this.announceToScreenReader('GKSS Summit app successfully installed. You can now use it offline.');
    
    // Show brief confirmation
    this.showConfirmation();
    
    // Clear deferral
    this.deferredPrompt = null;
  }

  showConfirmation() {
    const confirmation = document.createElement('div');
    confirmation.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 20px;
      right: 20px;
      background: #5a0a0a;
      color: white;
      padding: 16px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      z-index: 1000;
      animation: slideUp 0.3s ease-out;
      font-weight: 500;
    `;
    confirmation.textContent = '✓ App installed! Access it from your home screen.';
    
    document.body.appendChild(confirmation);
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideUp {
        from {
          transform: translateY(100px);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }
    `;
    document.head.appendChild(style);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      confirmation.style.animation = 'slideUp 0.3s ease-out reverse';
      setTimeout(() => confirmation.remove(), 300);
    }, 4000);
  }

  recordDismissal() {
    const dismissTime = Date.now();
    localStorage.setItem('gkss-pwa-dismiss-time', dismissTime.toString());
  }

  wasRecentlyDismissed() {
    const dismissTime = localStorage.getItem('gkss-pwa-dismiss-time');
    if (!dismissTime) return false;
    
    // Don't show again for 7 days
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    return (Date.now() - parseInt(dismissTime)) < sevenDaysMs;
  }

  announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    
    setTimeout(() => announcement.remove(), 1000);
  }
}

// Initialize PWA manager when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new PWAInstallManager();
  });
} else {
  new PWAInstallManager();
}

// Register service worker if supported
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('js/sw.js').catch((err) => {
    console.log('Service Worker registration failed:', err);
  });
}
