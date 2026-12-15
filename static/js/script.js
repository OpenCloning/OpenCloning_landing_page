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

    // Add umami event listeners to anchors
    document.querySelectorAll('a').forEach(a => {
        if (a.host !== window.location.host && !a.getAttribute('data-umami-event')) {
            a.setAttribute('data-umami-event', 'outbound-link-click');
            a.setAttribute('data-umami-event-url', a.href);
            a.setAttribute('data-umami-event-page', window.location.pathname);
        }
    });

});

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
