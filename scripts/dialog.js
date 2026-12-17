const dialog = document.querySelector('.dialog');
const saveButton = document.querySelector('.save-button');

saveButton.addEventListener('click', () => dialog.showModal());

document.querySelectorAll('.diskette').forEach((icon) => {
  const sprite = './svg/floppy.svg';

  if (location.protocol !== 'file:') {
    icon.querySelector('use').setAttribute('href', sprite + '#floppy');
    return;
  }

  // При открытии с диска браузеры ограничивают внешние ссылки в SVG use.
  const image = new Image();
  image.src = sprite;
  image.className = icon.getAttribute('class');
  image.alt = '';
  if (icon.classList.contains('button__icon')) {
    image.classList.add('button__icon_local');
  }
  icon.replaceWith(image);
});
