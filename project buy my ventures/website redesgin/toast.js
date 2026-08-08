(function() {
  // Inject CSS
  const style = document.createElement('style');
  style.textContent = `
    /* Custom Toast Notification */
    #customToast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #0E1513; /* var(--ink-2) */
      border: 1px solid #1C2724; /* var(--ink-3) */
      color: #EDF3F0; /* var(--text-hi) */
      padding: 16px 24px;
      border-radius: 14px; /* var(--r-md) */
      box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
      z-index: 10000;
      transform: translateY(150%);
      opacity: 0;
      transition: transform 0.4s cubic-bezier(.22, .61, .36, 1), opacity 0.4s;
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 500;
      font-size: 15px;
      font-family: "Inter", system-ui, -apple-system, sans-serif;
    }
    #customToast.show {
      transform: translateY(0);
      opacity: 1;
    }
    #customToast.error {
      border-left: 4px solid #ef4444;
    }
    #customToast.success {
      border-left: 4px solid #2BC48F; /* var(--sell) */
    }
    #customToast.info {
      border-left: 4px solid #3b82f6; /* A default blue for generic alerts */
    }
    #customToast .toast-icon {
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `;
  document.head.appendChild(style);

  // Inject HTML Container
  const toastContainer = document.createElement('div');
  toastContainer.id = 'customToast';
  toastContainer.innerHTML = `
    <div class="toast-icon" id="toastIcon"></div>
    <div id="toastMessage"></div>
  `;
  
  // Make sure it's appended after body is parsed
  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('customToast')) {
      document.body.appendChild(toastContainer);
    }
  });

  // Global function for explicit toast calls
  window.showToast = function(message, type = 'info') {
    // If called before DOMContentLoaded, append immediately to body
    if (!document.getElementById('customToast') && document.body) {
        document.body.appendChild(toastContainer);
    }
    
    const toast = document.getElementById('customToast');
    const toastMessage = document.getElementById('toastMessage');
    const toastIcon = document.getElementById('toastIcon');
    
    if (!toast) return; // Fallback if still no DOM

    toastMessage.innerText = message;
    toast.className = 'show ' + type;
    
    if (type === 'error' || message.toLowerCase().includes('mandatory') || message.toLowerCase().includes('error')) {
      toast.className = 'show error';
      toastIcon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
    } else if (type === 'success' || message.toLowerCase().includes('thanks') || message.toLowerCase().includes('approved')) {
      toast.className = 'show success';
      toastIcon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2BC48F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    } else {
      toast.className = 'show info';
      toastIcon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    }

    // Clear any existing timeout so quick successive alerts don't disappear too fast
    if (window.toastTimeout) {
      clearTimeout(window.toastTimeout);
    }
    
    window.toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  };

  // Override standard window.alert
  window.alert = function(message) {
    // Attempt to guess type based on text content
    let type = 'info';
    if (message.toLowerCase().includes('mandatory') || message.toLowerCase().includes('error') || message.toLowerCase().includes('please')) {
      type = 'error';
    } else if (message.toLowerCase().includes('thanks') || message.toLowerCase().includes('approved')) {
      type = 'success';
    }
    window.showToast(message, type);
  };
})();
