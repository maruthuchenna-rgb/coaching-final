/* --- BLOG CLIENT INTERACTIVE SCRIPTS --- */

document.addEventListener('DOMContentLoaded', () => {
  initBlogSearch();
  initBlogPagination();
});

/* --- SEARCH FILTERING --- */
function initBlogSearch() {
  const searchForm = document.getElementById('blog-search-form');
  const searchInput = document.getElementById('blog-search-input');
  
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = searchInput.value.toLowerCase().trim();
      const blogCards = document.querySelectorAll('.blog-post-card');
      
      let foundCount = 0;
      
      blogCards.forEach(card => {
        const title = card.querySelector('.blog-post-title').textContent.toLowerCase();
        const excerpt = card.querySelector('.blog-post-excerpt').textContent.toLowerCase();
        
        if (title.includes(query) || excerpt.includes(query)) {
          card.style.display = 'block';
          foundCount++;
          // Animate search results into view
          if (window.gsap) {
            gsap.fromTo(card, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 });
          }
        } else {
          card.style.display = 'none';
        }
      });
      
      // Update pagination status or show no results
      const paginationContainer = document.querySelector('.blog-pagination-nav');
      if (paginationContainer) {
        paginationContainer.style.display = query === '' ? 'block' : 'none';
      }
    });
  }
}

/* --- SIMULATED PAGINATION --- */
function initBlogPagination() {
  const paginationLinks = document.querySelectorAll('.page-link-btn');
  if (paginationLinks.length > 0) {
    paginationLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all
        paginationLinks.forEach(l => l.parentElement.classList.remove('active'));
        
        // Add active to current
        if (!link.classList.contains('prev-btn') && !link.classList.contains('next-btn')) {
          link.parentElement.classList.add('active');
        }
        
        // Smooth scroll to top of blog section
        const blogContainer = document.querySelector('.blog-posts-column');
        if (blogContainer) {
          window.scrollTo({
            top: blogContainer.offsetTop - 120,
            behavior: 'smooth'
          });
        }
      });
    });
  }
}
