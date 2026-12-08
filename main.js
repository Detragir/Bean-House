const video = document.getElementById('bannerVideo');
const image = document.getElementById('pauseImage');
const btn = document.getElementById('videoBtn');

btn.addEventListener('click', () => {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
});

function updateBanner() {
    const paused = video.paused;
    image.classList.toggle('show', paused);
    btn.innerHTML = paused
        ? '<i class="fa-solid fa-play"></i>'
        : '<i class="fa-solid fa-pause"></i>';
    btn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
}

video.addEventListener('play', updateBanner);
video.addEventListener('pause', updateBanner);

const music = document.getElementById('bannerMusic');
const musicBtn = document.getElementById('musicBtn');

musicBtn.addEventListener('click', () => {
    if (music.paused) {
        music.play();              // أول ضغطة تشغل
        music.muted = false;
    } else {
        music.muted = !music.muted;   // بعدها ميوت / صوت
    }

    musicBtn.innerHTML = music.muted
        ? '<i class="fa-solid fa-volume-xmark"></i>'
        : '<i class="fa-solid fa-volume-high"></i>';
    musicBtn.setAttribute('aria-label', music.muted ? 'Unmute music' : 'Mute music');
});