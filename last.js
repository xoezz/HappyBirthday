
// =================================
// FLOATING HEARTS
// =================================

const heartContainer = document.querySelector('.floating-hearts');

const heartEmojis = [
    '💗', '💕', '💖', '💝', '💓', '🌸'
];

function createHeart() {

    const heart = document.createElement('div');

    heart.className = 'heart';

    heart.textContent =
        heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    heart.style.left = Math.random() * 100 + 'vw';

    heart.style.fontSize =
        (Math.random() * 18 + 15) + 'px';

    heart.style.animationDuration =
        (Math.random() * 5 + 5) + 's';

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);
}

setInterval(createHeart, 800);


// =================================
// SPARKLE EFFECT
// =================================

const sparkleContainer = document.querySelector('.magic-sparkles');

function createSparkle() {

    const sparkle = document.createElement('div');

    sparkle.className = 'sparkle';

    sparkle.textContent = '✦';

    sparkle.style.left = Math.random() * 100 + 'vw';

    sparkle.style.top = Math.random() * 100 + 'vh';

    sparkle.style.fontSize =
        (Math.random() * 12 + 8) + 'px';

    sparkle.style.animationDelay =
        Math.random() * 3 + 's';

    sparkleContainer.appendChild(sparkle);

}

for (let i = 0; i < 35; i++) {
    createSparkle();
}


// =================================
// SCROLL REVEAL ANIMATION
// =================================

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('visible');

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add('visible');
    });

}


// =================================
// FINAL BUTTON INTERACTION
// =================================

const goodbyeButton = document.querySelector('.goodbye-btn');
const goodbyeNote = document.querySelector('.goodbye-note');

if (goodbyeButton && goodbyeNote) {

    goodbyeButton.addEventListener('click', () => {

        // Cegah tombol diklik berulang kali
        if (goodbyeButton.dataset.clicked === 'true') return;

        goodbyeButton.dataset.clicked = 'true';

        // Tampilkan pesan spesial
        goodbyeNote.textContent =
            "Surprise! Sending you the biggest hug and endless love, Natha! I hope you always smile. You deserve the world! 💗";

        goodbyeNote.classList.add('show');

        // Ubah tulisan tombol
        goodbyeButton.textContent = "You're So Loved, Natha! 💖";

        // Efek tombol membesar
        goodbyeButton.style.transform = 'scale(1.1)';

        // Hujan hati
        for (let i = 0; i < 40; i++) {
            setTimeout(() => {

                createHeart();

            }, i * 100);
        }

        // Kembalikan ukuran tombol
        setTimeout(() => {
            goodbyeButton.style.transform = 'scale(1)';
        }, 400);

    });

}


/* TYPING EFFECT: MEMORY CONTENT BERURUTAN */
function typeMemoryText(element, speed = 35) {
    if (!element) return Promise.resolve();

    const fullText = element.textContent.trim();
    element.textContent = "";

    return new Promise(resolve => {
        let index = 0;

        function typing() {
            if (index < fullText.length) {
                element.textContent += fullText.charAt(index);
                index++;

                setTimeout(typing, speed);
            } else {
                resolve();
            }
        }

        typing();
    });
}

async function startMemoryTyping() {
    const memories = document.querySelectorAll(".memory-card");

    for (const memory of memories) {
        const date = memory.querySelector(".memory-date");
        const heading = memory.querySelector("h3");
        const paragraph = memory.querySelector("p");

        // Ketik tanggal terlebih dahulu
        await typeMemoryText(date, 45);

        // Kemudian ketik judul
        await typeMemoryText(heading, 65);

        // Terakhir ketik isi cerita
        await typeMemoryText(paragraph, 30);

        // Jeda sebelum memori berikutnya
        await new Promise(resolve => setTimeout(resolve, 700));
    }
}

// Mulai ketika bagian memori terlihat
const memorySection = document.querySelector(".memory-section");

if (memorySection) {
    const memoryObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            memoryObserver.disconnect();
            startMemoryTyping();
        }
    }, { threshold: 0.15 });

    memoryObserver.observe(memorySection);
}
