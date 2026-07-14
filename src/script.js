// navigation
const itemNav = document.querySelector('#item-nav');
const hamburger = document.querySelector('#hamburger');

hamburger.addEventListener('click', function(e) {
    itemNav.classList.toggle('active');
    e.preventDefault();
});
