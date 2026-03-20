// ─── App Entry Point ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // 0. Apply school name from CONFIG everywhere
  renderSchoolName();

  // 1. Initialize WhatsApp buttons
  initWAButtons();

  // 2. Render service cards (all)
  renderServiceCards(SERVICES);

  // 3. Render package section (default: first service)
  const defaultService = SERVICES[0];
  selectPackageService(defaultService.id);

  // 4. Render portfolio
  renderPortfolio(PORTFOLIO);

  // 5. Render testimonials
  renderTestimonials();

  // 6. Render FAQs
  renderFAQs();

  // 7. Render footer
  renderFooter();

  // 8. Initialize Swiper (after testimonials rendered)
  new Swiper('#testimonial-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });

  // 9. Initialize AOS
  AOS.init({
    duration: 600,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });

  // 10. Initialize navbar
  initNavbar();

  // 11. Initialize filter tabs (services & portfolio)
  initServiceFilter();
  initPortfolioFilter();

  // 12. Initialize lightbox & FAQ accordion
  initLightbox();

  // 12. Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#' || href.length <= 1) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--navbar-height')) || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
