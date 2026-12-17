'use strict';
const offer = document.querySelector('#offer-dialog');
const account = document.querySelector('#account-dialog');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
document.querySelectorAll('[data-offer]').forEach(button => button.addEventListener('click', () => offer.showModal()));
document.querySelectorAll('.close-dialog').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
document.querySelector('#claim-offer').addEventListener('click', () => offer.close());
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', event => { if (event.target === dialog) { const box = dialog.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close(); } }));
document.querySelectorAll('[data-account]').forEach(button => button.addEventListener('click', () => { document.querySelector('#account-title').textContent = button.dataset.account;
    account.showModal(); }));
menu.addEventListener('click', () => { const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a === link)); }));
// Demonstration timer, not a real school promotion deadline.
const end = Date.now() + (5 * 24 * 60 + 12 * 60 + 30) * 60000;

function updateCountdown() { const minutes = Math.max(0, Math.floor((end - Date.now()) / 60000));
    document.querySelector('#countdown').textContent = `${String(Math.floor(minutes/1440)).padStart(2,'0')}d ${String(Math.floor(minutes%1440/60)).padStart(2,'0')}h ${String(minutes%60).padStart(2,'0')}m`; }
updateCountdown();
setInterval(updateCountdown, 60000);
setTimeout(() => offer.showModal(), 450);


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
