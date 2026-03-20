// ─── WhatsApp Integration ────────────────────────────────────────────────────

function buildWAUrl(message) {
  const number = CONFIG.phone;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}

function waGenericMsg() {
  const msg = `Halo, saya ingin mengetahui lebih lanjut tentang layanan *${CONFIG.schoolName}*. Boleh saya tanya-tanya dulu?`;
  return buildWAUrl(msg);
}

function waPackageMsg(serviceTitle, packageName, packagePrice) {
  const msg =
    `Halo, saya tertarik dengan layanan *${CONFIG.schoolName}*:\n\n` +
    `📦 Layanan: *${serviceTitle}*\n` +
    `🎯 Paket: *Paket ${packageName}*\n` +
    `💰 Harga: *${packagePrice}*\n\n` +
    `Boleh minta penjelasan lebih lanjut dan proses selanjutnya?`;
  return buildWAUrl(msg);
}

function initWAButtons() {
  const genericIds = ['nav-wa-btn', 'hero-wa-btn', 'mobile-wa-btn', 'cta-wa-btn', 'wa-float-btn'];
  genericIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.href = waGenericMsg();
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    }
  });
}
