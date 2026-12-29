const video = document.querySelector('#map');
const button = document.querySelector('#toggle');

const label = () => (button.textContent = video.paused ? 'Play' : 'Pause');
video.addEventListener('play', label);
video.addEventListener('pause', label);
button.addEventListener('click', () => (video.paused ? video.play() : video.pause()));
button.hidden = false;
label();

// don't autoplay for people who turned animations off
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
