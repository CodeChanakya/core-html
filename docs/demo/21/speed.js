// Changes how fast the video plays. The video element already knows how: playbackRate.
const video = document.querySelector('#lesson');
const speed = document.querySelector('#speed');
const label = document.querySelector('#speed-note');

speed.addEventListener('change', () => {
  video.playbackRate = Number(speed.value);
  label.textContent = 'Playing at ' + speed.value + 'x';
});
