/* --- SAAS DASHBOARD LOGIC & DYNAMIC CHARTS --- */

document.addEventListener('DOMContentLoaded', () => {
  initDashboardUserInfo();
  initDashboardSidebar();
  initDashboardDropdowns();
  initDashboardCharts();
  initDashboardCounters();
  initTaskChecklist();
});

/* --- DYNAMIC USER INFO (NAME & EMAIL FROM LOGIN) --- */
function initDashboardUserInfo() {
  const storedName = localStorage.getItem('userName');
  const storedEmail = localStorage.getItem('userEmail');

  const nameEls = document.querySelectorAll('.sidebar-user-name, #db-user-name, #top-user-name');
  const emailEls = document.querySelectorAll('.sidebar-user-email, #db-user-email, #top-user-email');
  const inputName = document.getElementById('setting-user-name');
  const inputEmail = document.getElementById('setting-user-email');

  if (storedName) {
    nameEls.forEach(el => { el.textContent = storedName; });
    if (inputName) inputName.value = storedName;
  }

  if (storedEmail) {
    emailEls.forEach(el => { el.textContent = storedEmail; });
    if (inputEmail) inputEmail.value = storedEmail;
  }
}

/* --- MOBILE SIDEBAR DRAWER TOGGLE --- */
function initDashboardSidebar() {
  const toggleBtn = document.getElementById('db-menu-toggle');
  const sidebar = document.getElementById('dashboard-sidebar');
  
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('active');
    });
    
    // Close sidebar on clicking anywhere outside
    document.addEventListener('click', (e) => {
      if (sidebar.classList.contains('active') && !sidebar.contains(e.target) && e.target !== toggleBtn) {
        sidebar.classList.remove('active');
      }
    });

    // Close sidebar when selecting any menu option on mobile
    sidebar.querySelectorAll('.sidebar-link').forEach(link => {
      link.addEventListener('click', () => {
        sidebar.classList.remove('active');
      });
    });
  }
}

/* --- DROPDOWN INTERACTIVES --- */
function initDashboardDropdowns() {
  const bell = document.getElementById('notification-bell-box');
  if (bell) {
    bell.addEventListener('click', (e) => {
      e.stopPropagation();
      const currentEmail = localStorage.getItem('userEmail') || 'admin@stacklysports.com';
      alert(`Notification Feed for ${currentEmail}:\n\n1. New Athlete Registration: "Alex Rivera"\n2. Match Rescheduled: Spike vs Centaurus (Aug 15)\n3. Payment Confirmed: Coach Lambert Monthly Fee`);
    });
  }
}

/* --- DYNAMIC CHARTS (CHART.JS) --- */
function initDashboardCharts() {
  if (typeof Chart === 'undefined') return;

  // Global settings overrides
  Chart.defaults.color = 'rgba(255, 255, 255, 0.6)';
  Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";

  // 1. Athlete Growth Chart (Admin Dashboard)
  const growthCtx = document.getElementById('athleteGrowthChart');
  if (growthCtx) {
    new Chart(growthCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        datasets: [{
          label: 'Total Athletes Registered',
          data: [65, 88, 120, 150, 185, 220, 275, 320],
          borderColor: '#FFB800',
          backgroundColor: 'rgba(255, 184, 0, 0.08)',
          fill: true,
          tension: 0.4,
          borderWidth: 3
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { grid: { color: 'rgba(255, 255, 255, 0.05)' } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // 2. Training Performance Chart (Coach Dashboard / Admin Dashboard)
  const perfCtx = document.getElementById('trainingPerfChart');
  if (perfCtx) {
    new Chart(perfCtx, {
      type: 'bar',
      data: {
        labels: ['Spike Power', 'Defense Rate', 'Serve Accuracy', 'Stamina Index', 'Tactics'],
        datasets: [
          {
            label: 'Centaurus Team Ave',
            data: [78, 85, 92, 80, 75],
            backgroundColor: '#FFB800'
          },
          {
            label: 'Spike Team Ave',
            data: [90, 72, 80, 85, 88],
            backgroundColor: 'rgba(255, 255, 255, 0.3)'
          }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { labels: { color: 'white' } } },
        scales: {
          y: { grid: { color: 'rgba(255, 255, 255, 0.05)' } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // 3. Weekly Activity Chart (Revenue/Hours)
  const revenueCtx = document.getElementById('revenueChart');
  if (revenueCtx) {
    new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
        datasets: [{
          label: 'Weekly Bookings Revenue ($)',
          data: [1200, 1900, 1500, 2500, 3100, 4200],
          borderColor: '#FF8A00',
          borderWidth: 3,
          backgroundColor: 'rgba(255, 138, 0, 0.1)',
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { grid: { color: 'rgba(255, 255, 255, 0.05)' } },
          x: { grid: { display: false } }
        }
      }
    });
  }
}

/* --- DASHBOARD VIEWPORT COUNTERS --- */
function initDashboardCounters() {
  const dbCounters = document.querySelectorAll('.db-counter-val');
  dbCounters.forEach(counter => {
    const target = parseFloat(counter.getAttribute('data-target')) || 0;
    let current = 0;
    const increment = target / 50;
    const update = () => {
      current += increment;
      if (current >= target) {
        counter.textContent = Math.round(target).toLocaleString();
      } else {
        counter.textContent = Math.round(current).toLocaleString();
        requestAnimationFrame(update);
      }
    };
    update();
  });
}

/* --- TASK CHECKLIST BEHAVIOR --- */
function initTaskChecklist() {
  const checkboxes = document.querySelectorAll('.db-task-checkbox');
  const progressBar = document.getElementById('db-task-progress');
  
  if (checkboxes.length > 0 && progressBar) {
    const updateProgress = () => {
      const checkedCount = document.querySelectorAll('.db-task-checkbox:checked').length;
      const totalCount = checkboxes.length;
      const percentage = Math.round((checkedCount / totalCount) * 100);
      progressBar.style.width = `${percentage}%`;
      progressBar.textContent = `${percentage}%`;
    };
    
    checkboxes.forEach(box => {
      box.addEventListener('change', updateProgress);
    });
    
    updateProgress(); // Initial run
  }
}
