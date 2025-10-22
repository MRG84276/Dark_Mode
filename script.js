const toggle = document.getElementById('darkModeToggle');
if (toggle) {
  toggle.addEventListener('change', () => {
    document.body.classList.toggle('dark-mode', toggle.checked);
  });
}

const cards = document.querySelectorAll('.car1');

cards.forEach((card, index) => {
  const dialog = card.querySelector('dialog');
  const closeBtn = dialog.querySelector('.close');

  card.querySelector('.botao2').addEventListener('click', () => {
    dialog.showModal();
  });

  closeBtn.addEventListener('click', () => {
    dialog.close();
  });
});
