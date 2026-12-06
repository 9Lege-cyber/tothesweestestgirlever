document.addEventListener("DOMContentLoaded", function () {

    // MUSIC PLAYER
    const music = document.getElementById("backgroundMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (music && musicBtn) {
        music.volume = 0.7;

        musicBtn.addEventListener("click", async function () {

            if (music.paused) {
                try {
                    await music.play();
                    musicBtn.textContent = "♫ Pause Our Song ❤️";
                } catch (error) {
                    alert("The song could not play. Please check your music file.");
                    console.log(error);
                }

            } else {
                music.pause();
                musicBtn.textContent = "♫ Play Our Song ❤️";
            }

        });
    }

    // YES BUTTON: OPEN THE PROMISE PAGE
    const yesBtn = document.getElementById("yesBtn");

    if (yesBtn) {
        yesBtn.addEventListener("click", function () {
            window.location.href = "promise.html";
        });
    }

    // NO BUTTON: RUN AWAY
    const noBtn = document.getElementById("noBtn");

    if (noBtn) {

        function moveButton() {

            const width = noBtn.offsetWidth;
            const height = noBtn.offsetHeight;

            const maxX = window.innerWidth - width - 20;
            const maxY = window.innerHeight - height - 20;

            const x = 10 + Math.random() * Math.max(0, maxX - 10);
            const y = 10 + Math.random() * Math.max(0, maxY - 10);

            noBtn.style.position = "fixed";
            noBtn.style.left = x + "px";
            noBtn.style.top = y + "px";
            noBtn.style.zIndex = "9999";
        }

        noBtn.addEventListener("pointerenter", moveButton);

        noBtn.addEventListener("pointerdown", function (event) {
            event.preventDefault();
            moveButton();
        });
    }

});