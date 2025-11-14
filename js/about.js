const btnBack = document.getElementById('btn-back');
if (btnBack) {
  btnBack.addEventListener('click', function() {
    if (window.history.length > 1) {
      window.history.back();
      setTimeout(() => {
        if (location.pathname.endsWith('about.html')) {
          location.href = 'index.html';
        }
      }, 300);
    } else {
      window.location.href = 'index.html';
    }
  });
}
