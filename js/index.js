const btnPendidikan = document.getElementById('btn-pendidikan');
if (btnPendidikan) {
  btnPendidikan.addEventListener('click', function() {
    window.location.href = 'pendidikan.html';
  });
}
const btnKeahlian = document.getElementById('btn-keahlian');
if (btnKeahlian) {
  btnKeahlian.addEventListener('click', function() {
    window.location.href = 'keahlian.html';
  });
}
const btnAbout = document.getElementById('btn-about');
if (btnAbout) {
  btnAbout.addEventListener('click', function() {
    window.location.href = 'about.html';
  });
}
