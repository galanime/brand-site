(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const titles = [['折面', 'Fold Study'], ['动势', 'Motion Study'], ['页间', 'Folio']];
  const gallery = document.querySelector('.cover-gallery');
  let selected = 0;
  function show(index) {
    selected = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = selected !== i;
      slide.classList.toggle('is-current', selected === i);
    });
    const [zh, en] = titles[selected];
    document.getElementById('current-link').href = slides[selected].getAttribute('href');
    document.getElementById('current-name').textContent = zh;
    document.getElementById('current-en').textContent = en;
    document.getElementById('current-number').textContent = String(selected + 1).padStart(2, '0');
    document.getElementById('slide-status').textContent = '当前展项，第 ' + (selected + 1) + ' 件，' + zh;
  }
  document.querySelector('.gallery-controls').hidden = false;
  document.getElementById('previous').addEventListener('click', () => show(selected - 1));
  document.getElementById('next').addEventListener('click', () => show(selected + 1));
  gallery.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const moveFocus = document.activeElement === slides[selected];
    show(selected + (event.key === 'ArrowLeft' ? -1 : 1));
    if (moveFocus) slides[selected].focus();
  });
})();
