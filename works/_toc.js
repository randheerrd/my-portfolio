(function () {
  var headings = Array.from(document.querySelectorAll('.sblk-head'));
  if (headings.length < 2) return;

  headings.forEach(function (h, i) { if (!h.id) h.id = 'toc-' + i; });

  var toc = document.createElement('nav');
  toc.className = 'page-toc';
  toc.setAttribute('aria-label', 'Page sections');

  var items = headings.map(function (h) {
    var d = document.createElement('div');
    d.className = 'toc-item';
    d.innerHTML =
      '<span class="toc-label">' + h.textContent + '</span>' +
      '<span class="toc-dash"></span>';
    d.addEventListener('click', function () {
      h.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    toc.appendChild(d);
    return { el: d, h: h };
  });

  document.body.appendChild(toc);

  function update() {
    var mid = window.scrollY + window.innerHeight * 0.35;
    var ai = 0;
    headings.forEach(function (h, i) {
      if (h.getBoundingClientRect().top + window.scrollY <= mid) ai = i;
    });
    items.forEach(function (o, i) { o.el.classList.toggle('active', i === ai); });
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}());
