const soundBtn = new Audio("sounds/click.mp3");

document.getElementById("btn").addEventListener("click", () => {
soundBtn.currentTime = 0;
soundBtn.play();
});