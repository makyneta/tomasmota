const yearRefined = document.getElementById('current-year-refined');
if (yearRefined) {
  yearRefined.textContent = new Date().getFullYear();
}

const benButton = document.querySelector('.mk-ben-tribute-button');
const benDialog = document.querySelector('.mk-ben-dialog');
const benDialogImage = document.querySelector('.mk-ben-dialog-image');
const benDialogClose = document.querySelector('.mk-ben-dialog-close');

if (benButton && benDialog && benDialogImage && benDialogClose) {
  const closeBenDialog = () => {
    if (benDialog.classList.contains('is-closing')) return;

    benDialog.classList.add('is-closing');
    window.setTimeout(() => {
      if (typeof benDialog.close === 'function') {
        benDialog.close();
      } else {
        benDialog.removeAttribute('open');
      }
      benDialog.classList.remove('is-closing');
    }, 180);
  };

  benButton.addEventListener('click', () => {
    benDialogImage.src = benButton.dataset.benImage;
    benDialog.classList.remove('is-closing');

    if (typeof benDialog.showModal === 'function') {
      benDialog.showModal();
    } else {
      benDialog.setAttribute('open', '');
    }
  });

  benDialogClose.addEventListener('click', closeBenDialog);

  benDialog.addEventListener('click', (event) => {
    if (event.target === benDialog) {
      closeBenDialog();
    }
  });

  benDialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeBenDialog();
  });
}