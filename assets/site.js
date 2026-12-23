document.querySelectorAll('.nf-mob-panel a').forEach(function (a) {
  a.addEventListener('click', function () { var d = a.closest('details'); if (d) d.removeAttribute('open'); });
});
