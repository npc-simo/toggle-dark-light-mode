const toggle = document.querySelector('.switch input');

toggle.addEventListener('change', function () {
    if (this.checked) {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }
});
