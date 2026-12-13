/* Kullanım araması: başlık eşleşmesi önde; Türkçe karaktere ve büyük harfe duyarsız */
(function () {
  var kutu = document.getElementById('ara'), sonuc = document.getElementById('ara-sonuc'), liste = document.getElementById('kategoriler');
  if (!kutu) return;
  var dizin = null;
  function normal(s) {
    return s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[.,;:!?()]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function kacis(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function ara() {
    var q = normal(kutu.value);
    if (!q || !dizin) { sonuc.hidden = true; if (liste) liste.hidden = false; return; }
    var kelimeler = q.split(' ');
    var bulunan = dizin.map(function (x) {
      var puan = 0;
      for (var i = 0; i < kelimeler.length; i++) {
        var k = kelimeler[i];
        if (x.n.indexOf(k) >= 0) puan += 3; else if (x.m.indexOf(k) >= 0) puan += 1; else return null;
      }
      return { x: x, puan: puan };
    }).filter(Boolean).sort(function (a, b) { return b.puan - a.puan; }).slice(0, 40);
    sonuc.hidden = false;
    if (liste) liste.hidden = true;
    sonuc.innerHTML = bulunan.length
      ? '<p class="sayi">' + bulunan.length + ' konu</p><ul class="konular">' + bulunan.map(function (s) { return '<li><a href="' + s.x.u + '">' + kacis(s.x.b) + '</a> <small>' + kacis(s.x.k) + '</small><span>' + kacis(s.x.a) + '</span></li>'; }).join('') + '</ul>'
      : '<p class="sayi">Sonuç yok. Başka bir kelime deneyin ya da kategorilere göz atın.</p>';
  }
  fetch('ara.json').then(function (y) { return y.json(); }).then(function (d) { dizin = d; ara(); });
  kutu.addEventListener('input', ara);
  var q = new URLSearchParams(location.search).get('q');
  if (q) kutu.value = q;
})();
