// script for humberger toggle

 document.addEventListener('DOMContentLoaded', function () {
        const Icon = document.getElementById('icon');
        const Menu = document.querySelector('.menu');

        Icon.addEventListener('click', function () {
            Menu.classList.toggle('active');
            Icon.classList.toggle('active');
        });
    });
