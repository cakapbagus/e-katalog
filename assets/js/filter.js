// ─── Service Filter ───────────────────────────────────────────────────────────
let currentFilter = 'all';

function initServiceFilter() {
  const tabs = document.querySelectorAll('#filter-tabs .filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      if (filter === currentFilter) return;

      currentFilter = filter;

      // Update active state
      tabs.forEach(t => {
        t.classList.toggle('active', t.dataset.filter === filter);
        t.setAttribute('aria-selected', t.dataset.filter === filter);
      });

      // Filter and re-render services
      const filtered = filter === 'all'
        ? SERVICES
        : SERVICES.filter(s => s.category === filter);

      renderServiceCards(filtered);
      if (window.AOS) AOS.refresh();
    });
  });
}

// ─── Portfolio Filter ─────────────────────────────────────────────────────────
let currentPortfolioFilter = 'all';

function initPortfolioFilter() {
  const tabs = document.querySelectorAll('#portfolio-filter-tabs .filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.portfolioFilter;
      if (filter === currentPortfolioFilter) return;

      currentPortfolioFilter = filter;

      tabs.forEach(t => t.classList.toggle('active', t.dataset.portfolioFilter === filter));

      const filtered = filter === 'all'
        ? PORTFOLIO
        : PORTFOLIO.filter(p => p.category === filter);

      renderPortfolio(filtered);
      if (window.AOS) AOS.refresh();
    });
  });
}

// ─── Package Service Selector ─────────────────────────────────────────────────
let currentPackageService = null;

function selectPackageService(serviceId) {
  if (currentPackageService === serviceId) {
    // Just scroll
    scrollToSection('paket');
    return;
  }
  currentPackageService = serviceId;
  renderPackages(serviceId);
  scrollToSection('paket');
}

// ─── Hero chip → filter + scroll ─────────────────────────────────────────────
function filterAndScroll(category) {
  // Aktifkan tab filter yang sesuai
  const tabs = document.querySelectorAll('#filter-tabs .filter-tab');
  tabs.forEach(tab => {
    const isTarget = tab.dataset.filter === category;
    tab.classList.toggle('active', isTarget);
    tab.setAttribute('aria-selected', isTarget);
  });

  // Re-render cards sesuai kategori
  currentFilter = category;
  const filtered = SERVICES.filter(s => s.category === category);
  renderServiceCards(filtered);
  if (window.AOS) AOS.refresh();

  // Scroll ke section layanan
  scrollToSection('layanan');
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navbar-height')) || 72;
    const top = el.getBoundingClientRect().top + window.scrollY - offset - 16;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
