'use strict';
const menu = document.querySelector('.menu');
const navigation = document.querySelector('.nav nav');
menu.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
}));
const dialog = document.querySelector('#demo');
document.querySelectorAll('[data-demo]').forEach(button => button.addEventListener('click', () => {
    document.querySelector('#dialog-title').textContent = button.dataset.demo;
    dialog.showModal();
}));
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });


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
document.addEventListener('DOMContentLoaded', () => {
    const video = document.querySelector('.course-video');
    const controls = document.querySelector('.video-controls');
    const playBtn = document.querySelector('.video-toggle');
    const soundBtn = document.querySelector('.sound-toggle');

    // Show and play the video after 3 seconds
    setTimeout(() => {
        video.classList.add('is-visible');
        controls.classList.add('is-visible');
        video.play().catch(() => {});
    }, 3000);

    // Play / Pause
    playBtn.addEventListener('click', () => {
        if (video.paused) {
            video.play();
            playBtn.textContent = '❚❚';
            playBtn.setAttribute('aria-label', 'Pause video');
        } else {
            video.pause();
            playBtn.textContent = '▶';
            playBtn.setAttribute('aria-label', 'Play video');
        }
    });

    // Sound on / off
    soundBtn.addEventListener('click', () => {
        video.muted = !video.muted;
        soundBtn.textContent = video.muted ? '🔇' : '🔊';
        soundBtn.setAttribute('aria-label', video.muted ? 'Turn sound on' : 'Turn sound off');
    });
});