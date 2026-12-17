// ---------- Promo countdown ----------
// Set your real sale end date here, e.g. '2026-10-06T23:59:59+01:00' (WAT).
// If left empty, the timer starts at 5 days 12 hours from the visitor's first visit.
var SALE_END = '';

(function() {
    var el = document.getElementById('countdown');
    if (!el) return;
    var end;
    if (SALE_END) {
        end = new Date(SALE_END).getTime();
    } else {
        end = Number(localStorage.getItem('shintSaleEnd'));
        if (!end || end < Date.now()) {
            end = Date.now() + (5 * 24 + 12) * 60 * 60 * 1000;
            localStorage.setItem('shintSaleEnd', String(end));
        }
    }

    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function tick() {
        var diff = Math.max(0, end - Date.now());
        var d = Math.floor(diff / 86400000);
        var h = Math.floor((diff % 86400000) / 3600000);
        el.textContent = pad(d) + 'd ' + pad(h) + 'h';
    }
    tick();
    setInterval(tick, 60000);
})();

// ---------- Mobile menu ----------
(function() {
    var btn = document.getElementById('menuToggle');
    var sidebar = document.getElementById('sidebar');
    if (!btn || !sidebar) return;
    btn.addEventListener('click', function() {
        var open = sidebar.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    sidebar.addEventListener('click', function(e) {
        if (e.target.closest('a')) {
            sidebar.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
        }
    });
})();

// ---------- Active menu item ----------
(function() {
    var links = document.querySelectorAll('.nav-link');
    links.forEach(function(link) {
        link.addEventListener('click', function() {
            links.forEach(function(l) { l.classList.remove('active'); });
            link.classList.add('active');
        });
    });
})();

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();



//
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