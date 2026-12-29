
// =================================
// FLOATING HEARTS
// =================================

const heartContainer = document.querySelector('.floating-hearts');

const heartEmojis = [
    '💗', '💕', '💖', '💝', '💓', '🌸'
];

function createHeart() {

    if (!heartContainer) return;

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

    if (!sparkleContainer) return;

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

if (sparkleContainer) {
    for (let i = 0; i < 35; i++) {
        createSparkle();
    }
}


// =================================
// SCROLL REVEAL ANIMATION
// =================================

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                // Jangan tampilkan final message sebelum waktunya
                if (entry.target.classList.contains('final-message')) {
                    return;
                }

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

        if (!element.classList.contains('final-message')) {
            element.classList.add('visible');
        }

    });

}


// =================================
// MEMORY TYPING EFFECT BERURUTAN
// =================================

async function startMemoryTyping() {

    const memories = document.querySelectorAll('.memory-card');

    const finalMessage = document.querySelector('.final-message');

    const memoryTexts = [];

    // Simpan semua teks asli dan kosongkan seluruh memori
    memories.forEach(memory => {

        const date = memory.querySelector('.memory-date');
        const heading = memory.querySelector('h3');
        const paragraph = memory.querySelector('p');

        memoryTexts.push({
            date: date.textContent.trim(),
            heading: heading.textContent.trim(),
            paragraph: paragraph.textContent.trim()
        });

        date.textContent = '';
        heading.textContent = '';
        paragraph.textContent = '';

    });

    // Sembunyikan final message sampai semua memori selesai
    if (finalMessage) {
        finalMessage.classList.remove('visible');
        finalMessage.classList.remove('show-message');
    }

    // Fungsi mengetik teks
    function typeText(element, text, speed) {

        return new Promise(resolve => {

            let index = 0;

            function typing() {

                if (index < text.length) {

                    element.textContent += text.charAt(index);

                    index++;

                    setTimeout(typing, speed);

                } else {

                    resolve();

                }

            }

            typing();

        });

    }

    // Ketik memori satu per satu
    for (let i = 0; i < memories.length; i++) {

        const memory = memories[i];

        const date = memory.querySelector('.memory-date');
        const heading = memory.querySelector('h3');
        const paragraph = memory.querySelector('p');

        // Tanggal
        await typeText(date, memoryTexts[i].date, 40);

        // Judul
        await typeText(heading, memoryTexts[i].heading, 60);

        // Isi cerita
        await typeText(paragraph, memoryTexts[i].paragraph, 30);

        // Jeda sebelum memori berikutnya
        await new Promise(resolve => setTimeout(resolve, 600));

    }

    // =================================
    // SEMUA MEMORI SELESAI
    // TAMPILKAN FINAL MESSAGE
    // =================================

    await new Promise(resolve => setTimeout(resolve, 700));

    if (finalMessage) {

        finalMessage.classList.add('visible');
        finalMessage.classList.add('show-message');

    }

}


// =================================
// MULAI TYPING SAAT MEMORY TERLIHAT
// =================================

const memorySection = document.querySelector('.memory-section');

if (memorySection) {

    const memoryObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                memoryObserver.disconnect();

                startMemoryTyping();

            }

        });

    }, {
        threshold: 0.15
    });

    memoryObserver.observe(memorySection);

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
            "Surprisee! Sending youu thee biggestt hug and endless lovee saayaangg! I hope youu always smilee. Youuu deservee the world saayaangg! 💗";

        goodbyeNote.classList.add('show');

        // Ubah tulisan tombol
        goodbyeButton.textContent =
            "You're So Loved saayaangg! 💖";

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
