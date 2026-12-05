

var burger = document.querySelector('.burger');
var nav = document.querySelector('.nav');

burger.addEventListener('click', function () {
  var open = nav.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});


