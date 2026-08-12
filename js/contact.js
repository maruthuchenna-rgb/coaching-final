/* --- CONTACT FORM INTERACTION & VALIDATION --- */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

function initContactForm() {
  const form = document.getElementById('contact-form');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      const inputs = form.querySelectorAll('.form-control-custom, .form-check-input');
      
      inputs.forEach(input => {
        // Clear previous error styles
        input.classList.remove('is-invalid');
        
        if (input.hasAttribute('required')) {
          if (input.type === 'checkbox' && !input.checked) {
            isValid = false;
            input.classList.add('is-invalid');
          } else if (input.value.trim() === '') {
            isValid = false;
            input.classList.add('is-invalid');
          }
        }
        
        // Email match check
        if (input.type === 'email' && input.value !== '') {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(input.value)) {
            isValid = false;
            input.classList.add('is-invalid');
          }
        }
      });
      
      if (isValid) {
        showSuccessModal();
        form.reset();
      } else {
        // Focus first invalid element
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
      }
    });
  }
}

function showSuccessModal() {
  // Create standard premium modal notification
  const modalHtml = `
    <div id="contact-success-modal" class="contact-success-modal" style="
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(21, 19, 33, 0.9);
      backdrop-filter: blur(10px);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.5s ease;
    ">
      <div class="success-box" style="
        background: var(--secondary-dark, #242133);
        border: 1px solid var(--primary-accent, #FFB800);
        padding: 40px;
        border-radius: 16px;
        max-width: 450px;
        text-align: center;
        box-shadow: 0 10px 40px rgba(255, 184, 0, 0.15);
        color: white;
      ">
        <i class="fa-solid fa-circle-check" style="font-size: 3.5rem; color: #FFB800; margin-bottom: 20px;"></i>
        <h3 style="font-weight: 800; font-size: 1.5rem; margin-bottom: 12px;">MESSAGE SENT!</h3>
        <p style="color: #777481; font-size: 0.875rem; margin-bottom: 25px;">
          Thanks for reaching out! A Stackly Sports coordinator will contact you within 24 hours.
        </p>
        <button id="close-success-modal" class="btn-stackly btn-stackly-primary" style="padding: 10px 24px; border: none; border-radius: 4px;">OKAY, AWESOME</button>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', modalHtml);
  const modal = document.getElementById('contact-success-modal');
  
  // Fade in
  setTimeout(() => {
    modal.style.opacity = '1';
  }, 50);
  
  const closeBtn = document.getElementById('close-success-modal');
  closeBtn.addEventListener('click', () => {
    modal.style.opacity = '0';
    setTimeout(() => {
      modal.remove();
    }, 500);
  });
}
