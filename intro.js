const clickSound = new Audio("sounds/click.mp3");
const music = new Audio("sounds/comosedice.ogg");
music.loop = true;
music.volume = 0.5;

function playClick() {
	clickSound.currentTime = 0;
	clickSound.play();
}

document.getElementById("next").addEventListener("click", playClick);

document.getElementById("bttn").addEventListener("click", () => {
	playClick();

	if (music.paused) {
		music.play();
	} else {
		music.pause();
	}
});
