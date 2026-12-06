(function () {
  var D = window.PF_DATA, app = document.getElementById('app');
  var WA = 'https://wa.me/201144694019';
  var lang = (location.hash === '#en') ? 'en' : 'ar';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function d(i) { return ' style="--d:' + i + 's"'; }
  function render() {
    var t = D[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'ar' ? 'معرض مشاريع أسامه حجازي' : 'Osama Hegazy: projects';
    var h = '';
    h += '<header class="pf-hero"><div class="pf-bar"><img class="pf-logo" src="5-ogh-logo.png" alt="OGH">' +
      '<div class="pf-toggle" role="group" aria-label="Language">' +
      '<button type="button" class="pf-lang" data-l="ar" aria-pressed="' + (lang === 'ar') + '">العربية</button>' +
      '<button type="button" class="pf-lang" data-l="en" aria-pressed="' + (lang === 'en') + '">EN</button></div></div>' +
      '<p class="pf-eyebrow pf-h-a"' + d(.35) + '>' + esc(t.eyebrow) + '</p>' +
      '<h1 class="pf-h1"><span class="pf-line pf-h-a"' + d(.45) + '>' + esc(t.h1a) + '</span><br><span class="pf-line pf-accent pf-h-a"' + d(.6) + '>' + esc(t.h1b) + '</span></h1>' +
      '<p class="pf-sub pf-h-a"' + d(.8) + '>' + esc(t.sub) + '</p>' +
      '<div class="pf-cta pf-h-a"' + d(.95) + '><a class="pf-btn pf-btn-main" href="' + WA + '" target="_blank" rel="noopener">' + esc(t.cta1) + '</a>' +
      '<a class="pf-btn pf-btn-ghost" href="#pf-projects" data-scroll>' + esc(t.cta2) + '</a></div></header>';
    h += '<section id="pf-projects" class="pf-section"><h2 class="pf-h2 pf-rv">' + esc(t.built) + '</h2><div class="pf-grid">';
    t.projects.forEach(function (p, i) {
      var tag = p.brief ? 'a' : 'article';
      h += '<' + tag + ' class="pf-card pf-rv' + (p.brief ? ' pf-card-link' : '') + '"' +
        (p.brief ? ' href="' + esc(p.brief) + '" target="_blank" rel="noopener"' : '') + d(i * .12) +
        '><div class="pf-top"><span class="pf-num">' + ('0' + p.n).slice(-2) + '</span><span class="pf-tag">' + esc(p.tag) + '</span></div>' +
        '<h3 class="pf-name" dir="auto">' + esc(p.name) + '</h3><p class="pf-p">' + esc(p.desc) + '</p><dl class="pf-facts">';
      p.facts.forEach(function (f) { h += '<div><dt>' + esc(f.label) + '</dt><dd>' + esc(f.value) + '</dd></div>'; });
      h += '</dl>';
      if (p.bullets.length) { h += '<ul class="pf-bul">'; p.bullets.forEach(function (b) { h += '<li>' + esc(b) + '</li>'; }); h += '</ul>'; }
      if (p.brief) { h += '<span class="pf-brief">' + esc(t.briefCta) + ' <span aria-hidden="true">\u2197</span></span>'; }
      h += '</' + tag + '>';
    });
    h += '</div></section><section class="pf-section"><h2 class="pf-h2 pf-rv">' + esc(t.next) + '</h2><p class="pf-lead pf-rv">' + esc(t.nextIntro) + '</p><div class="pf-ideas">';
    t.ideas.forEach(function (x, k) {
      h += '<div class="pf-idea pf-rv"' + d(k * .14) + '><span class="pf-soon">' + esc(t.soon) + '</span><h3 class="pf-iname">' + esc(x.name) + '</h3><p class="pf-idesc">' + esc(x.detail) + '</p></div>';
    });
    h += '</div></section><section class="pf-final pf-rv"><h2 class="pf-fh">' + esc(t.ctaTitle) + '</h2><p class="pf-fp">' + esc(t.ctaText) + '</p>' +
      '<a class="pf-btn pf-btn-main" href="' + WA + '" target="_blank" rel="noopener">' + esc(t.ctaBtn) + '</a></section>';
    app.innerHTML = h;
    reveal();
  }
  var io;
  function reveal() {
    var els = app.querySelectorAll('.pf-rv');
    app.classList.remove('pf-anim');
    if (io) io.disconnect();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    app.classList.add('pf-anim');
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('pf-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (n) { io.observe(n); });
    setTimeout(function () { els.forEach(function (n) { n.classList.add('pf-in'); }); }, 6000);
  }
  app.addEventListener('click', function (e) {
    var b = e.target.closest('.pf-lang');
    if (b) { lang = b.getAttribute('data-l'); history.replaceState(null, '', lang === 'en' ? '#en' : location.pathname + location.search); render(); return; }
    var s = e.target.closest('[data-scroll]');
    if (s) { e.preventDefault(); var el = document.getElementById('pf-projects'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
  });
  render();
})();
