// ─── Portfolio Lightbox ───────────────────────────────────────────────────────
let lightboxItems = [];
let lightboxIndex = 0;

function openLightbox(id) {
  lightboxItems = currentPortfolioFilter === 'all'
    ? PORTFOLIO
    : PORTFOLIO.filter(p => p.category === currentPortfolioFilter);

  lightboxIndex = lightboxItems.findIndex(p => p.id === id);
  if (lightboxIndex === -1) return;

  renderLightboxContent(lightboxItems[lightboxIndex]);
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function lightboxNext() {
  lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
  renderLightboxContent(lightboxItems[lightboxIndex]);
}

function lightboxPrev() {
  lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
  renderLightboxContent(lightboxItems[lightboxIndex]);
}

function renderLightboxContent(item) {
  const cat = CAT_CONFIG[item.category] || {};
  const cfg = PORTFOLIO_ICONS[item.category] || {};

  document.getElementById('lightbox-content').innerHTML = `
    <div class="lightbox__img-wrap">
      <i class="${cfg.icon || 'fa-solid fa-image'}" style="color:${cfg.color || '#ccc'}"></i>
    </div>
    <div class="lightbox__info">
      <div class="lightbox__meta">
        <span class="badge badge--${item.category}">${cat.label || item.category}</span>
        <span style="font-size:var(--text-xs);color:var(--color-text-mid)">${item.client}</span>
      </div>
      <h3 class="lightbox__title">${item.title}</h3>
      <p class="lightbox__desc">${item.desc}</p>
      <div style="margin-top:1.5rem">
        <a href="${waGenericMsg()}" target="_blank" rel="noopener noreferrer"
          class="btn btn--wa btn--sm">
          <i class="fa-brands fa-whatsapp"></i> Tanya tentang proyek ini
        </a>
      </div>
    </div>`;
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  const nextBtn  = document.getElementById('lightbox-next');
  const prevBtn  = document.getElementById('lightbox-prev');

  closeBtn?.addEventListener('click', closeLightbox);
  nextBtn?.addEventListener('click', lightboxNext);
  prevBtn?.addEventListener('click', lightboxPrev);

  // Close on backdrop click
  lightbox?.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') lightboxNext();
    if (e.key === 'ArrowLeft') lightboxPrev();
  });
}

// ─── FAQ Accordion ────────────────────────────────────────────────────────────
function toggleFAQ(index) {
  const item    = document.querySelector(`.faq-item[data-faq="${index}"]`);
  const answer  = document.getElementById(`faq-answer-${index}`);
  const btn     = item?.querySelector('.faq-question');
  const isOpen  = item?.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item.open').forEach(el => {
    el.classList.remove('open');
    const ans = el.querySelector('.faq-answer');
    if (ans) ans.style.maxHeight = null;
    const b = el.querySelector('.faq-question');
    if (b) b.setAttribute('aria-expanded', 'false');
  });

  // Open clicked (if it was closed)
  if (!isOpen && item && answer) {
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
    btn?.setAttribute('aria-expanded', 'true');
  }
}
