(function () {
  var container = document.getElementById('footer');
  if (!container) return;

  fetch('/assets/ui/footer/main.html?v=' + Date.now())
    .then(function (response) {
      if (!response.ok) throw new Error('Não foi possível carregar o footer.');
      return response.text();
    })
    .then(function (html) {
      container.innerHTML = html;

      var stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = '/assets/styles/footer.css?v=' + Date.now();
      document.head.appendChild(stylesheet);

      var script = document.createElement('script');
      script.src = '/assets/scripts/footer.js?v=' + Date.now();
      document.body.appendChild(script);
    })
    .catch(function (error) {
      console.error(error);
    });
})();
