var currentCity = 'Уфа';

function sayWelcome() {
  console.log('Welcome to ' + currentCity);
}

setTimeout(function () {
  var currentCity = 'Москва';
  sayWelcome();
}, 1000);
