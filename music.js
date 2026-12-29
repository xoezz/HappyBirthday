
const music = document.getElementById("birthdayMusic");
const button = document.getElementById("musicButton");

if (music && button) {

    const savedTime = Number(sessionStorage.getItem("musicTime") || 0);
    const shouldPlay = sessionStorage.getItem("musicPlaying") === "true";

    async function restoreMusic() {

        if (music.readyState < 1) {
            await new Promise(resolve => {
                music.addEventListener("loadedmetadata", resolve, { once: true });
            });
        }

        if (
            savedTime > 0 &&
            Number.isFinite(music.duration) &&
            savedTime < music.duration
        ) {
            music.currentTime = savedTime;
        }

        if (shouldPlay) {
            try {
                await music.play();
                button.textContent = "⏸ Pause Music";
            } catch (error) {
                button.textContent = "🎵 Play Music";
            }
        }
    }

    restoreMusic();

    music.addEventListener("timeupdate", () => {
        sessionStorage.setItem("musicTime", String(music.currentTime));
    });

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
        sessionStorage.setItem("musicTime", String(music.currentTime));
    });
}
