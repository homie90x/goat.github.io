const revealBtn = document.getElementById('revealBtn');
const mediaArea = document.getElementById('mediaArea');
const playerVideo = document.getElementById('playerVideo');

let revealed = false;

revealBtn.addEventListener('click', () => {
  revealed = !revealed;

  mediaArea.classList.toggle('revealed', revealed);
  revealBtn.textContent = revealed ? 'hide' : 'reveal';

  if (revealed) {
    playerVideo.play();
    setTimeout(() => {
      ronaldoOverlay.classList.add('visible');
      sfx.currentTime = 0;
      sfx.play();
    }, 3000);
  } else {
    playerVideo.pause();
    playerVideo.currentTime = 0;
    ronaldoOverlay.classList.remove('visible');
    sfx.pause();
    sfx.currentTime = 0;
  }
});