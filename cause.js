
/* TYPING EFFECT UNTUK JUDUL DAN INTRO */
function typeText(element, text, speed, callback) {
    if (!element) return;

    element.textContent = "";
    let index = 0;

    function typing() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(typing, speed);
        } else if (callback) {
            callback();
        }
    }

    typing();
}

window.addEventListener("load", () => {
    const title = document.querySelector("h1");
    const intro = document.querySelector(".intro-text");

    const titleText = "Happy Birthday Sayangkuuu 💖";
    const introText = "Inii beberapaa alasaan kenapaa kamuu special bangeet sayaang";

    // Judul diketik terlebih dahulu
    typeText(title, titleText, 75, () => {
        // Setelah judul selesai, intro mulai diketik
        typeText(intro, introText, 45);
    });
});

// Reasons database for Natha
const reasons = [
    {
        text: "Kamuu itu orang yang baiik samaa hebaat banget. Kamuu layak ngerasain semuaa kebahagiaan di dunia inii sayaang. 💖",
        emoji: "🌷",
        gif: "gif1.gif"
    },
    {
        text: "Senyummuu bisa bikin harikuu yang biasa ajaa inii jadi kerasa jauh lebih spesial tauuu. Jangan pernah berhenti senyum, yaa sayaangkuuu! 💗",
        emoji: "✨",
        gif: "gif2.gif"
    },
    {
        text: "Kamuu pantes bangeet dapetin momen-momen indaah, seneeng yang nggak ada habisnyaa, samaa semua rasaa sayaangg darii oraangg yaang kamuu sayaangg. 🌸",
        emoji: "💕",
        gif: "gif1.gif"
    },
    {
        text: "Tetap jadii Nathaa yang luar biasaa kayak sekarang, yaaa cantiikk. Duniaakuu rasanyaa jauh lebih ceraahh bangeet sejak ada kamuu sayaangg! 🥳",
        emoji: "🦋",
        gif: "gif2.gif"
    }
];

// State management
let currentReasonIndex = 0;
let isTransitioning = false;
let storyMode = false;

const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');

// Create reason card with typing effect
function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';

    const text = document.createElement('div');
    text.className = 'reason-text';

    const fullText = `${reason.emoji} ${reason.text}`;
    let charIndex = 0;

    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';

    const gifImage = document.createElement('img');
    gifImage.src = reason.gif;
    gifImage.alt = 'A little birthday surprise';

    gifOverlay.appendChild(gifImage);

    card.appendChild(text);
    card.appendChild(gifOverlay);

    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.7,
        ease: "back.out(1.5)"
    });

    // Typing animation
    function typeText() {
        if (charIndex < fullText.length) {
            text.textContent += fullText.charAt(charIndex);
            charIndex++;

            setTimeout(typeText, 40);
        }
    }

    typeText();

    return card;
}

// Display new reason
function displayNewReason() {
    if (isTransitioning || storyMode) return;

    if (currentReasonIndex >= reasons.length) {
        return;
    }

    isTransitioning = true;

    const reason = reasons[currentReasonIndex];
    const card = createReasonCard(reason);

    reasonsContainer.appendChild(card);

    reasonCounter.textContent =
        `Reason ${currentReasonIndex + 1} of ${reasons.length} ♡`;

    currentReasonIndex++;

    createFloatingElement();

    // Show ending section after all reasons
    if (currentReasonIndex === reasons.length) {
        storyMode = true;

        shuffleButton.textContent = "Enter Our Storylane 💫";
        shuffleButton.classList.add('story-mode');

        gsap.to(shuffleButton, {
            scale: 1.1,
            duration: 0.5,
            ease: "elastic.out"
        });

        const teddy = document.querySelector('.teddy-hug');
        const endingText = document.querySelector('.ending-text');
        const endingSubtext = document.querySelector('.ending-subtext');

        gsap.to(teddy, {
            scale: 1,
            duration: 1,
            ease: "elastic.out(1, 0.5)"
        });

        gsap.to(endingText, {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: 0.3
        });

        gsap.to(endingSubtext, {
            opacity: 1,
            duration: 1,
            delay: 0.8
        });
    }

    // Tunggu sampai animasi mengetik selesai
    const typingDuration = `${reason.emoji} ${reason.text}`.length * 40;

    setTimeout(() => {
        isTransitioning = false;
    }, typingDuration + 700);
}

// Floating decorations
function createFloatingElement() {
    const elements = ['🌸', '✨', '💖', '🦋', '💕', '💗'];

    const element = document.createElement('div');
    element.className = 'floating';

    element.textContent =
        elements[Math.floor(Math.random() * elements.length)];

    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 15) + 'px';

    document.body.appendChild(element);

    gsap.to(element, {
        y: -window.innerHeight - 100,
        x: Math.random() * 100 - 50,
        rotation: Math.random() * 360,
        duration: Math.random() * 5 + 5,
        opacity: 0,
        ease: "none",
        onComplete: () => element.remove()
    });
}

// Button interaction
shuffleButton.addEventListener('click', () => {

    if (storyMode) {
        gsap.to('body', {
            opacity: 0,
            duration: 1,
            onComplete: () => {
                window.location.href = 'last.html';
            }
        });

        return;
    }

    gsap.to(shuffleButton, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });

    displayNewReason();
});

// Custom heart cursor
const cursor = document.querySelector('.custom-cursor');

document.addEventListener('mousemove', (e) => {
    if (!cursor) return;

    gsap.to(cursor, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.2
    });
});

// Floating elements periodically
setInterval(createFloatingElement, 2500);
