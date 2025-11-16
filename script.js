function moveSmoothRandom(elm) {

    // Switch to absolute only after trying to escape
    elm.style.position = "absolute";

    const maxX = window.innerWidth - elm.clientWidth - 50;
    const maxY = window.innerHeight - elm.clientHeight - 50;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    elm.style.left = `${newX}px`;
    elm.style.top = `${newY}px`;
}

const noBtn = document.getElementById("move-random");

noBtn.addEventListener("mouseenter", () => {
    moveSmoothRandom(noBtn);
});

noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveSmoothRandom(noBtn);
});
