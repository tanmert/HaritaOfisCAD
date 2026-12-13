/* cad.haritaofis.com ortak davranışlar: telefon uyarısı, son sürüm bilgisi, ekran görüntüsü büyütme */
(function () {
  var SAYFA = location.href.split('#')[0];

  // Telefon / tablet: Windows programı orada çalışmaz; bağlantıyı bilgisayara göndermeyi öner
  var ua = navigator.userAgent || '';
  var mobil = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (mobil) document.documentElement.classList.add('mobil');

  var bildirim = document.getElementById('bildirim');
  function bildir(m) {
    if (!bildirim) return;
    bildirim.textContent = m;
    bildirim.classList.add('gorunur');
    setTimeout(function () { bildirim.classList.remove('gorunur'); }, 2200);
  }

  var paylas = document.getElementById('paylas');
  if (paylas && navigator.share) {
    paylas.hidden = false;
    paylas.addEventListener('click', function () {
      navigator.share({ title: 'HaritaOfis CAD', text: 'HaritaOfis CAD — Windows için indir', url: SAYFA }).catch(function () {});
    });
  }
  var kopyala = document.getElementById('kopyala');
  if (kopyala) kopyala.addEventListener('click', function () {
    if (navigator.clipboard) navigator.clipboard.writeText(SAYFA).then(function () { bildir('Bağlantı kopyalandı'); }, function () { bildir(SAYFA); });
    else bildir(SAYFA);
  });

  // Son sürüm bilgisi (olmazsa sabit yazı kalır)
  var surum = document.getElementById('surum');
  if (surum) fetch('https://api.github.com/repos/tanmert/HaritaOfisCAD/releases/latest')
    .then(function (y) { return y.ok ? y.json() : null; })
    .then(function (r) {
      if (!r || !r.tag_name) return;
      var a = (r.assets || []).filter(function (x) { return x.name === 'HaritaOfis-CAD-setup.exe'; })[0];
      var mb = a ? ' · ' + Math.round(a.size / 1048576) + ' MB' : '';
      var t = r.published_at ? new Date(r.published_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
      surum.textContent = 'Sürüm ' + r.tag_name.replace(/^v/, '') + (t ? ' · ' + t : '') + mb + ' · Ücretsiz, e-postayla kayıt · Windows 10 / 11 (64 bit)';
    })
    .catch(function () {});

  // Ekran görüntüsünü büyüt
  var d = document.getElementById('buyutme');
  if (d) {
    var di = d.querySelector('img');
    document.querySelectorAll('[data-buyut]').forEach(function (img) {
      img.addEventListener('click', function () {
        di.src = img.currentSrc || img.src;
        di.alt = img.alt;
        if (d.showModal) d.showModal(); else window.open(di.src);
      });
    });
    d.addEventListener('click', function () { d.close(); });
  }
})();
