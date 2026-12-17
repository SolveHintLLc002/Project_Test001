'use strict';
const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navigation.classList.toggle('open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.querySelectorAll('a').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open menu');
}));
const dialog = document.querySelector('#demo-dialog');
document.querySelectorAll('[data-demo]').forEach(button => button.addEventListener('click', () => {
    document.querySelector('#dialog-title').textContent = button.dataset.demo;
    dialog.showModal();
}));
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});



// For timer settings
document.addEventListener('DOMContentLoaded', () => {
    (() => {
        const countdown = document.getElementById('countdown');
        if (!countdown) return;

        // Midnight, 1 January 2027, Nigeria time (UTC+1)
        const target = new Date('2027-01-01T00:00:00+01:00').getTime();
        const pad = (n) => String(n).padStart(2, '0');
        let timer;

        function update() {
            const left = target - Date.now();

            if (left <= 0) {
                countdown.textContent = '00d 00h 00m 00s';
                clearInterval(timer);
                return;
            }

            const days = Math.floor(left / 86400000);
            const hours = Math.floor(left / 3600000) % 24;
            const minutes = Math.floor(left / 60000) % 60;
            const seconds = Math.floor(left / 1000) % 60;

            countdown.textContent = `${pad(days)}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
        }

        timer = setInterval(update, 1000);
        update();
    })();
});
