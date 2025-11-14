const btnBack = document.getElementById('btn-back');
if (btnBack) {
  btnBack.addEventListener('click', function() {
    // Try go back in history first; fallback to index.html
    if (window.history.length > 1) {
      window.history.back();
      // As extra safety, after short delay if still on same page, go to index
      setTimeout(() => {
        if (location.pathname.endsWith('keahlian.html')) {
          location.href = 'index.html';
        }
      }, 300);
    } else {
      window.location.href = 'index.html';
    }
  });
}

// Modal logic for "Info lebih lanjut" buttons
const modal = document.getElementById('skill-modal');
const modalTitle = modal ? modal.querySelector('#modal-title') : null;
const modalBody = modal ? modal.querySelector('#modal-body') : null;
const modalClose = modal ? modal.querySelector('.modal-close') : null;

const skillDetails = {
  networking: {
    title: 'Networking - Detail',
    body: '<p>Detail: Konfigurasi dasar Mikrotik, subnetting, VLAN, routing dasar, pengamanan jaringan, dan troubleshooting.</p>',
  imgs: ['image/Screenshot_1.png', 'image/Screenshot_4.png']
  },
  sysadmin: {
    title: 'Sysadmin - Detail',
    body: '<p>Detail: Mengelola server Debian, konfigurasi layanan (web, DNS, SSH), backup, dan keamanan dasar.</p>',
    imgs: ['image/Screenshot_2.png', 'image/Screenshot_3.png']
  }
};

function openModalFor(skillKey) {
  if (!modal || !skillDetails[skillKey]) return;
  modal.setAttribute('aria-hidden', 'false');
  modalTitle.innerText = skillDetails[skillKey].title;
  // show images if provided (supports imgs array or single img)
  const imgs = skillDetails[skillKey].imgs;
  const singleImg = skillDetails[skillKey].img;
  if (Array.isArray(imgs) && imgs.length) {
    const imgsHtml = imgs.map(src => `<img src="${encodeURI(src)}" alt="${skillDetails[skillKey].title}" class="modal-img">`).join('');
    modalBody.innerHTML = `<div class="modal-img-gallery">${imgsHtml}</div>` + (skillDetails[skillKey].body || '');
  } else if (singleImg) {
    modalBody.innerHTML = `<img src="${encodeURI(singleImg)}" alt="${skillDetails[skillKey].title}" class="modal-img">` + (skillDetails[skillKey].body || '');
  } else {
    modalBody.innerHTML = skillDetails[skillKey].body || '';
  }
}

function closeModal() {
  if (!modal) return;
  modal.setAttribute('aria-hidden', 'true');
}

document.addEventListener('click', (e) => {
  const infoBtn = e.target.closest && e.target.closest('.info-btn');
  if (infoBtn) {
    const skill = infoBtn.getAttribute('data-skill');
    openModalFor(skill);
  }
  if (e.target.matches('.modal-overlay') || e.target.matches('.modal-close')) {
    closeModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
