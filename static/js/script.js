// Preloader js


window.addEventListener('load', function () {

    // Initialize slider
    const sliders = document.querySelectorAll('.slow-slider');

    sliders.forEach(slider => {
        // Initialize each slider with options
        $(slider).slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: false,
            autoplaySpeed: 15000,
            dots: true,
            arrows: true
        });
    });

    // After this, make the slick-dots button 
    // restart gifs on click
    $('.slick-dots li button').on('click', function () {
        console.log('clicked');
        // Find all gif images in the parent slick-slider
        const gifs = $(this).closest('.slick-slider').find('img.img-fluid');
        // Restart the gifs
        gifs.each(function () {
            const gif = $(this);
            console.log('restarting gif', gif);
            // Force gif reload by updating src
            const src = gif.attr('src');
            gif.attr('src', '').attr('src', src);
        });
    });

});

// Umami click tracking.
// Every link and button gets data-umami-event* attributes right before the click
// reaches umami's own listener (window capture runs before umami's document
// capture), so umami sends the event and handles navigation. This also covers
// elements created later (e.g. slick arrows/dots). Elements with a hand-written
// data-umami-event are left alone.
//
// Event name: "<where>: <what>", e.g. "hero: Try it in your browser", "Web app: Docs",
//   "FAQ: Is OpenCloning free?". <where> is the nearest data-umami-context (card or
//   option title, set in the templates), else the page section, else (plain
//   content pages like the changelog) the heading the element sits under.
// Properties: type (outbound-link / internal-link / button / faq), label, section, url.
(function () {
    const MAX_NAME = 50; // umami's limit for event names

    function clean(text) {
        return (text || '').replace(/\s+/g, ' ').trim().slice(0, 100);
    }

    function labelOf(el) {
        const img = el.querySelector('img[alt]');
        return clean(el.getAttribute('data-umami-label')) ||
            clean(el.getAttribute('aria-label')) ||
            clean(el.getAttribute('title')) ||
            clean(el.textContent) ||
            clean(img && img.alt) ||
            '(no label)';
    }

    // Section id, "header"/"footer", or e.g. "hero" for <section class="landing-hero">
    function sectionOf(el) {
        if (el.closest('header')) return 'header';
        if (el.closest('footer')) return 'footer';
        const block = el.closest('section');
        if (!block) return 'page';
        if (block.id) return block.id;
        const cls = Array.from(block.classList).find(c => /^landing-/.test(c) && c !== 'landing-section');
        return cls ? cls.replace(/^landing-/, '') : 'content';
    }

    // Last heading before el inside its section (e.g. the changelog entry a link is in)
    function headingBefore(el) {
        const stop = el.closest('section') || document.body;
        for (let node = el; node && node !== stop; node = node.parentElement) {
            for (let sib = node.previousElementSibling; sib; sib = sib.previousElementSibling) {
                if (/^H[1-4]$/.test(sib.tagName)) return clean(sib.textContent);
                const inner = sib.querySelectorAll('h1, h2, h3, h4');
                if (inner.length) return clean(inner[inner.length - 1].textContent);
            }
        }
        return '';
    }

    // Where on the page: card/option title from the templates, else the section,
    // else (plain content pages) the heading the element sits under
    function whereOf(el) {
        const context = el.closest('[data-umami-context]');
        if (context) return clean(context.getAttribute('data-umami-context'));
        const section = sectionOf(el);
        if (section !== 'content') return section;
        return headingBefore(el) || section;
    }

    // Shorten "where" first so the label (what was clicked) stays readable
    function eventName(where, what) {
        const short = (text, n) => text.length <= n ? text : text.slice(0, n - 1) + '…';
        const room = MAX_NAME - what.length - 2;
        return short(short(where, Math.max(room, 15)) + ': ' + what, MAX_NAME);
    }

    window.addEventListener('click', function (e) {
        const el = e.target.closest && e.target.closest('a, button');
        if (!el) return;
        if (el.hasAttribute('data-umami-event') && !el.hasAttribute('data-umami-auto')) return;

        let type = 'button';
        if (el.tagName === 'A' && el.getAttribute('href')) {
            // mailto: links have no host, so they count as outbound
            type = el.host !== window.location.host ? 'outbound-link' : 'internal-link';
            el.setAttribute('data-umami-event-url', el.href.slice(0, 500));
        }
        const label = labelOf(el);
        el.setAttribute('data-umami-auto', '');
        el.setAttribute('data-umami-event', eventName(whereOf(el), label));
        el.setAttribute('data-umami-event-type', type);
        el.setAttribute('data-umami-event-label', label);
        el.setAttribute('data-umami-event-section', sectionOf(el));
    }, true);

    // FAQ questions opened (<details> toggles don't go through umami's click handling)
    document.addEventListener('toggle', function (e) {
        const details = e.target;
        if (!details.matches || !details.matches('details') || !details.open) return;
        if (!window.umami) return;
        const summary = details.querySelector('summary');
        const question = clean(summary ? summary.textContent : '');
        window.umami.track(eventName('FAQ', question), {
            type: 'faq',
            label: question,
            section: sectionOf(details),
        });
    }, true);
})();

// Videos with a pause/play button (layouts/partials/landing/media.html).
// They play on their own unless the visitor asks for reduced motion.
document.addEventListener('DOMContentLoaded', function () {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('video[data-pausable]').forEach(function (video) {
        const button = video.parentElement.querySelector('.media-video-toggle');
        const icon = button.querySelector('i');

        function update() {
            const playing = !video.paused;
            icon.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
            button.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
        }

        video.addEventListener('play', update);
        video.addEventListener('pause', update);
        button.addEventListener('click', function () {
            if (video.paused) { video.play(); } else { video.pause(); }
        });
        button.hidden = false;

        if (!reduceMotion) {
            // Browsers may still refuse; the button then shows "play"
            video.play().catch(update);
        }
        update();
    });
});
