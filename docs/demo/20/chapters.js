// Chapter buttons: jump the audio player to a time and start playing.
// The player itself needs no script; only these buttons do.
const player = document.querySelector('#episode');
const status = document.querySelector('#now');

for (const button of document.querySelectorAll('[data-time]')) {
  button.addEventListener('click', () => {
    player.currentTime = Number(button.dataset.time);
    player.play();
    status.textContent = 'Playing from ' + button.textContent.trim();
  });
}
