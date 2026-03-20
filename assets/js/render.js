// ─── School Name ─────────────────────────────────────────────────────────────
function renderSchoolName() {
  // Update semua teks nama sekolah
  document.querySelectorAll('.js-school-name').forEach(el => {
    el.textContent = CONFIG.schoolName;
  });
  document.querySelectorAll('.js-school-tagline').forEach(el => {
    el.textContent = CONFIG.schoolFullName.split('—')[1]?.trim() || 'Solusi Digital';
  });

  // Update title & meta
  const titleEl = document.getElementById('page-title');
  if (titleEl) document.title = `${CONFIG.schoolName} — E-Katalog Layanan Digital untuk UMKM`;

  const ogTitle = document.getElementById('og-title');
  if (ogTitle) ogTitle.setAttribute('content', `${CONFIG.schoolName} — Solusi Digital untuk UMKM`);

  // Update aria-label logo
  const navLogo = document.getElementById('nav-logo-link');
  if (navLogo) navLogo.setAttribute('aria-label', `${CONFIG.schoolName} Home`);

  const navLogoImg = document.getElementById('nav-logo-img');
  if (navLogoImg) navLogoImg.setAttribute('alt', `${CONFIG.schoolName} Logo`);
}

// ─── Category config ─────────────────────────────────────────────────────────
const CAT_CONFIG = {
  web:   { label: 'Web Development', icon: 'fa-solid fa-globe',    cls: 'web' },
  foto:  { label: 'Fotografi',       icon: 'fa-solid fa-camera',   cls: 'foto' },
  video: { label: 'Videografi',      icon: 'fa-solid fa-film',     cls: 'video' },
  training: { label: 'Training',     icon: 'fa-solid fa-chalkboard-user', cls: 'training' },
  iot:   { label: 'IoT',             icon: 'fa-solid fa-wifi',        cls: 'iot'    },
  design:{ label: 'Desain Grafis',  icon: 'fa-solid fa-swatchbook',      cls: 'design'  },
  mobile:  { label: 'Mobile',            icon: 'fa-solid fa-mobile-screen',      cls: 'mobile'   },
  digital: { label: 'Digital Marketing', icon: 'fa-solid fa-bullhorn',           cls: 'digital'  },
  content: { label: 'Content Creative',  icon: 'fa-solid fa-pen-nib',            cls: 'content'  },
  data:    { label: 'Data',              icon: 'fa-solid fa-database',           cls: 'data'     },
  niche:   { label: 'Niche',             icon: 'fa-solid fa-wand-magic-sparkles', cls: 'niche'   },
};

// ─── Service Cards ────────────────────────────────────────────────────────────
function renderServiceCards(services) {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  if (!services || services.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <i class="fa-solid fa-box-open"></i>
        <p>Tidak ada layanan untuk kategori ini.</p>
      </div>`;
    return;
  }

  grid.innerHTML = services.map(svc => {
    const cat = CAT_CONFIG[svc.category] || {};
    return `
    <div class="service-card" data-aos="fade-up">
      <div class="service-card__body">
        <div class="service-card__header">
          <div class="service-card__icon service-card__icon--${cat.cls}">
            <i class="${svc.icon}"></i>
          </div>
          <span class="badge badge--${cat.cls}">${cat.label}</span>
        </div>
        <h3 class="service-card__title">${svc.title}</h3>
        <p class="service-card__desc">${svc.desc}</p>
        <div class="service-card__footer">
          <div class="service-card__price">
            <span>Mulai dari</span>
            <strong>${svc.startingPrice}</strong>
          </div>
          <button class="btn btn--outline-dark btn--sm"
            onclick="selectPackageService('${svc.id}')"
            aria-label="Lihat paket ${svc.title}">
            Lihat Paket
          </button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ─── Package Selector Tabs ────────────────────────────────────────────────────
function renderPkgTabs(activeId) {
  const container = document.getElementById('pkg-tabs');
  if (!container) return;

  container.innerHTML = SERVICES.map(svc => {
    const cat = CAT_CONFIG[svc.category] || {};
    const isActive = svc.id === activeId;
    return `
    <button class="pkg-tab${isActive ? ' active' : ''}"
      onclick="selectPackageService('${svc.id}')"
      title="${svc.title}">
      <i class="${cat.icon}"></i>
      ${svc.title.length > 22 ? svc.title.substring(0, 22) + '…' : svc.title}
    </button>`;
  }).join('');
}

// ─── Package Cards ────────────────────────────────────────────────────────────
function renderPackages(serviceId) {
  const svc = SERVICES.find(s => s.id === serviceId);
  if (!svc) return;

  const cat = CAT_CONFIG[svc.category] || {};

  // Update title
  const titleEl = document.getElementById('pkg-service-title');
  if (titleEl) {
    titleEl.innerHTML = `<i class="${svc.icon}" style="color:var(--color-${svc.category === 'iot' ? 'iot' : svc.category})"></i> ${svc.title}`;
  }

  const grid = document.getElementById('packages-grid');
  if (!grid) return;

  grid.innerHTML = svc.packages.map(pkg => {
    const featureHTML = pkg.features.map(f => `
      <li class="pkg-feature ${f.included ? 'included' : 'excluded'}">
        <i class="fa-solid ${f.included ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
        <span>${f.text}</span>
      </li>`).join('');

    const waUrl = waPackageMsg(svc.title, pkg.name, pkg.price);

    return `
    <div class="pkg-card${pkg.popular ? ' popular' : ''}" data-aos="fade-up">
      ${pkg.popular ? '<div class="pkg-card__popular-badge">⭐ Paling Populer</div>' : ''}
      <div class="pkg-card__name">Paket ${pkg.name}</div>
      <div class="pkg-card__price">${pkg.price}</div>
      <div class="pkg-card__price-note">${pkg.note || ''}</div>
      <div class="pkg-card__divider"></div>
      <ul class="pkg-card__features">${featureHTML}</ul>
      <div class="pkg-card__cta">
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--wa">
          <i class="fa-brands fa-whatsapp"></i> Pesan via WhatsApp
        </a>
      </div>
    </div>`;
  }).join('');

  // Update tab active state
  renderPkgTabs(serviceId);

  // Animate
  if (window.AOS) AOS.refresh();
}

// ─── Portfolio Grid ───────────────────────────────────────────────────────────
const PORTFOLIO_ICONS = {
  web:   { icon: 'fa-solid fa-globe',  color: 'var(--color-web)' },
  foto:  { icon: 'fa-solid fa-camera', color: 'var(--color-foto)' },
  video: { icon: 'fa-solid fa-film',   color: 'var(--color-video)' },
  training: { icon: 'fa-solid fa-chalkboard-user', color: 'var(--color-training)' },
  iot:   { icon: 'fa-solid fa-wifi',        color: 'var(--color-iot)'    },
  design:{ icon: 'fa-solid fa-swatchbook',    color: 'var(--color-design)' },
  mobile:  { icon: 'fa-solid fa-mobile-screen',       color: 'var(--color-mobile)'  },
  digital: { icon: 'fa-solid fa-bullhorn',            color: 'var(--color-digital)' },
  content: { icon: 'fa-solid fa-pen-nib',             color: 'var(--color-content)' },
  data:    { icon: 'fa-solid fa-database',            color: 'var(--color-data)'    },
  niche:   { icon: 'fa-solid fa-wand-magic-sparkles', color: 'var(--color-niche)'   },
};

function renderPortfolio(items) {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;

  if (!items || items.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><i class="fa-solid fa-images"></i><p>Belum ada portfolio untuk kategori ini.</p></div>`;
    return;
  }

  grid.innerHTML = items.map(item => {
    const cfg = PORTFOLIO_ICONS[item.category] || PORTFOLIO_ICONS.web;
    const cat = CAT_CONFIG[item.category] || {};
    return `
    <div class="portfolio-item" data-id="${item.id}" data-aos="fade-up"
      onclick="openLightbox(${item.id})" role="button" tabindex="0"
      aria-label="Lihat detail: ${item.title}"
      onkeydown="if(event.key==='Enter') openLightbox(${item.id})">
      <div class="portfolio-item__placeholder" style="font-size:2.5rem; color:${cfg.color}">
        <i class="${cfg.icon}"></i>
        <span>${cat.label || item.category}</span>
      </div>
      <div class="portfolio-item__overlay">
        <span class="badge badge--${item.category}" style="margin-bottom:0.5rem">${cat.label}</span>
        <div class="portfolio-item__title">${item.title}</div>
        <div class="portfolio-item__client">${item.client}</div>
      </div>
    </div>`;
  }).join('');
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function renderTestimonials() {
  const wrapper = document.getElementById('testimonial-wrapper');
  if (!wrapper) return;

  wrapper.innerHTML = TESTIMONIALS.map(t => {
    const stars = Array(t.stars).fill('<i class="fa-solid fa-star"></i>').join('');
    return `
    <div class="swiper-slide">
      <div class="testimonial-card">
        <div class="testimonial-card__stars">${stars}</div>
        <p class="testimonial-card__quote">${t.quote}</p>
        <div class="testimonial-card__author">
          <div class="testimonial-card__avatar">${t.initial}</div>
          <div>
            <div class="testimonial-card__name">${t.name}</div>
            <div class="testimonial-card__role">${t.role}</div>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function renderFAQs() {
  const list = document.getElementById('faq-list');
  if (!list) return;

  list.innerHTML = FAQS.map((faq, i) => `
    <div class="faq-item" data-faq="${i}">
      <div class="faq-question" onclick="toggleFAQ(${i})" role="button" tabindex="0"
        aria-expanded="false" onkeydown="if(event.key==='Enter') toggleFAQ(${i})">
        <span>${faq.q}</span>
        <div class="faq-question__icon" aria-hidden="true">
          <i class="fa-solid fa-plus"></i>
        </div>
      </div>
      <div class="faq-answer" id="faq-answer-${i}">
        <div class="faq-answer__inner">${faq.a}</div>
      </div>
    </div>`).join('');
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function renderFooter() {
  // Socials
  const socialsEl = document.getElementById('footer-socials');
  if (socialsEl) {
    socialsEl.innerHTML = `
      <a href="${CONFIG.instagram}" class="footer__social-link" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-instagram"></i></a>
      <a href="${CONFIG.youtube}"   class="footer__social-link" aria-label="YouTube"   target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-youtube"></i></a>
      <a href="${CONFIG.linkedin}"  class="footer__social-link" aria-label="LinkedIn"  target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-linkedin-in"></i></a>
      <a href="${CONFIG.tiktok}"    class="footer__social-link" aria-label="TikTok"    target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-tiktok"></i></a>`;
  }

  // Contact
  const contactEl = document.getElementById('footer-contact');
  if (contactEl) {
    contactEl.innerHTML = `
      <div class="footer__contact-item">
        <i class="fa-brands fa-whatsapp"></i>
        <span><a href="${waGenericMsg()}" target="_blank" rel="noopener noreferrer">+${CONFIG.phone.replace('62','62 ')}</a></span>
      </div>
      <div class="footer__contact-item">
        <i class="fa-solid fa-envelope"></i>
        <span><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></span>
      </div>
      <div class="footer__contact-item">
        <i class="fa-solid fa-location-dot"></i>
        <span>${CONFIG.address}</span>
      </div>`;
  }

  // Copyright
  const copyEl = document.getElementById('footer-copyright');
  if (copyEl) {
    copyEl.innerHTML = `&copy; ${new Date().getFullYear()} ${CONFIG.schoolFullName}. All rights reserved.`;
  }

  // CTA contact info
  const ctaContact = document.getElementById('cta-contact-info');
  if (ctaContact) {
    ctaContact.innerHTML = `
      <div class="cta-contact-item">
        <i class="fa-brands fa-whatsapp"></i>
        <span>+${CONFIG.phone.replace('62','62 ')}</span>
      </div>
      <div class="cta-contact-item">
        <i class="fa-solid fa-envelope"></i>
        <span>${CONFIG.email}</span>
      </div>`;
  }
}
