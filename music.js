
const music = document.getElementById("birthdayMusic");
const button = document.getElementById("musicButton");

if (music && button) {

    const savedTime = sessionStorage.getItem("musicTime");
    const isPlaying = sessionStorage.getItem("musicPlaying");

    if (savedTime) {
        music.addEventListener("loadedmetadata", () => {
            if (Number(savedTime) < music.duration) {
                music.currentTime = Number(savedTime);
            }
        }, { once: true });
    }

    if (isPlaying === "true") {
        music.play().then(() => {
            button.textContent = "⏸ Pause Music";
        }).catch(() => {
            button.textContent = "🎵 Play Music";
        });
    }

    button.addEventListener("click", async () => {

        if (music.paused) {
            try {
                await music.play();
                sessionStorage.setItem("musicPlaying", "true");
                button.textContent = "⏸ Pause Music";
            } catch (error) {
                console.log("Music gagal diputar:", error);
            }

        } else {
            music.pause();
            sessionStorage.setItem("musicPlaying", "false");
            button.textContent = "🎵 Play Music";
        }

    });

    window.addEventListener("pagehide", () => {
        sessionStorage.setItem("musicTime", music.currentTime);
    });

}
