(function () {
  var RECAP_URL = 'https://www.instagram.com/makynetadev/p/DgvygTWjTzR/';
  var RECAP_COVER = '/assets/images/institutional/recap26.jpg';
  var FALLBACK_COVER = '/assets/images/ui/og-image.webp';

  function lisbonDateParts() {
    var parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Lisbon',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(new Date());
    var values = {};

    parts.forEach(function (part) {
      if (part.type !== 'literal') values[part.type] = Number(part.value);
    });

    return values;
  }

  function isHolidayPeriod() {
    var date = lisbonDateParts();
    return (date.month === 12 && date.day >= 20) ||
      (date.month === 1 && date.day >= 1 && date.day <= 6);
  }

  function closePopup(popup) {
    popup.hidden = true;
    document.body.classList.remove('holiday-popup-open');
  }

  function createPopup() {
    var popup = document.createElement('div');
    popup.className = 'holiday-popup';
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-modal', 'true');
    popup.setAttribute('aria-labelledby', 'holiday-popup-title');
    popup.innerHTML =
      '<div class="holiday-popup__dialog">' +
        '<button class="holiday-popup__close" type="button" aria-label="Fechar popup">&times;</button>' +
        '<img class="holiday-popup__image" src="' + RECAP_COVER + '" alt="Capa do Recap 2026">' +
        '<div class="holiday-popup__content">' +
          //'<p class="holiday-popup__kicker">Boas festas</p>' +
          '<h2 class="holiday-popup__title" id="holiday-popup-title">Boas Festas!</h2>' +
          '<p class="holiday-popup__message">Desejo a tod@s um Feliz Natal e um excelente Ano Novo. Veja já o meu recap  de 2026.</p>' +
          '<a class="holiday-popup__button" href="' + RECAP_URL + '">Ver o Recap 2026</a>' +
        '</div>' +
      '</div>';

    document.body.appendChild(popup);

    var closeButton = popup.querySelector('.holiday-popup__close');
    var image = popup.querySelector('.holiday-popup__image');

    closeButton.addEventListener('click', function () {
      closePopup(popup);
    });

    popup.addEventListener('click', function (event) {
      if (event.target === popup) closePopup(popup);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !popup.hidden) closePopup(popup);
    });

    image.addEventListener('error', function () {
      if (image.src.indexOf(FALLBACK_COVER) === -1) image.src = FALLBACK_COVER;
    });

    document.body.classList.add('holiday-popup-open');
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (isHolidayPeriod()) createPopup();
  });
})();
