/* --- AUTHENTICATION & ROLE SELECTION SCRIPTS --- */

document.addEventListener('DOMContentLoaded', () => {
  initRoleSelection();
  initFormValidation();
});

let selectedRole = 'coach'; // Default selected role

/* --- ROLE SELECTION CARDS --- */
function initRoleSelection() {
  const roleCards = document.querySelectorAll('.role-card');
  const roleInput = document.getElementById('selected-role-input');
  
  if (roleCards.length > 0) {
    roleCards.forEach(card => {
      card.addEventListener('click', () => {
        // Clear selected class from all cards
        roleCards.forEach(c => c.classList.remove('selected'));
        
        // Select current card
        card.classList.add('selected');
        selectedRole = card.getAttribute('data-role');
        
        // Update hidden field if it exists
        if (roleInput) {
          roleInput.value = selectedRole;
        }
      });
    });
  }
}

/* Helper function to derive display name from email */
function deriveNameFromEmail(email) {
  if (!email) return 'Logged User';
  const prefix = email.split('@')[0];
  const parts = prefix.split(/[._-]/);
  const capitalized = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
  return capitalized || 'Logged User';
}

/* --- VALIDATION AND REDIRECTS --- */
function initFormValidation() {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const transitionWipe = document.getElementById('transition-wipe');
  
  // Login Form Submission
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      
      if (!email || !password) {
        alert('Please fill out all fields.');
        return;
      }

      // Save logged in user info to LocalStorage
      const userName = deriveNameFromEmail(email);
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userName', userName);
      localStorage.setItem('userRole', selectedRole);
      
      // Premium transition before redirect
      if (transitionWipe) {
        transitionWipe.classList.add('active');
        setTimeout(() => {
          if (selectedRole === 'admin') {
            window.location.href = 'admin-dashboard.html';
          } else {
            window.location.href = 'coach-dashboard.html';
          }
        }, 600);
      } else {
        if (selectedRole === 'admin') {
          window.location.href = 'admin-dashboard.html';
        } else {
          window.location.href = 'coach-dashboard.html';
        }
      }
    });
  }
  
  // Signup Form Submission
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      const confirmPassword = document.getElementById('confirm-password').value.trim();
      const agree = document.getElementById('agree-terms').checked;
      
      if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all fields.');
        return;
      }
      
      if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
      }
      
      if (!agree) {
        alert('You must agree to the Terms of Service & Privacy Policy.');
        return;
      }

      // Save created account user info
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userName', name);
      localStorage.setItem('userRole', selectedRole);
      
      // Premium transition redirect to login
      if (transitionWipe) {
        transitionWipe.classList.add('active');
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 600);
      } else {
        window.location.href = 'login.html';
      }
    });
  }
}
