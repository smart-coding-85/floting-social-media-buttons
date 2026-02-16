document.querySelectorAll('.triggerButton').forEach(OpenMenu);

function OpenMenu(active) {
  if (active.classList.contains('triggerButton') === true) {
    active.addEventListener('click', function (e) {
      e.preventDefault();
      this.parentElement.classList.toggle('active');
      this.nextElementSibling.classList.toggle('active');
    });
  }
}
