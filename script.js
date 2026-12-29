
/* CUSTOM CURSOR */

const cursor = document.querySelector('.cursor');

if (cursor && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
}

/* TYPING EFFECT */

const greetingText = `Haloo Sayangkuuu! Kenapa kamuu cantiik banget, lucuu banget, gemees bangeet, baiik bangeet, sabaar bangeett, sempurnaa banget siii?! Aku sayaaang kamuuuu bangeettt.
Pokoknyaa kamuu berhak dapet semuaa kasih sayaang di duniaa inii sayaangg, titik! 💖`;

const greetingElement = document.querySelector('.greeting');

let charIndex = 0;

function typeGreeting() {
    if (greetingElement && charIndex < greetingText.length) {
        greetingElement.textContent += greetingText.charAt(charIndex);
        charIndex++;

        setTimeout(typeGreeting, 65);
    }
}

/* FLOATING ELEMENTS */

const floatingElements = [
    '💗',
    '💕',
    '💖',
    '🌸',
    '✨',
    '🎀',
    '💞'
];

function createFloating() {
    const element = document.createElement('div');

    element.className = 'floating';

    element.textContent =
        floatingElements[
            Math.floor(Math.random() * floatingElements.length)
        ];

    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = '100vh';

    element.style.fontSize =
        (Math.random() * 20 + 18) + 'px';

    document.body.appendChild(element);

    gsap.to(element, {
        y: -window.innerHeight - 100,
        x: Math.random() * 150 - 75,
        rotation: Math.random() * 360,
        duration: Math.random() * 5 + 5,
        opacity: 0.9,
        ease: "none",

        onComplete: () => {
            element.remove();
        }
    });
}

/* INITIALIZE ANIMATIONS */

window.addEventListener('load', () => {

    // TITLE ANIMATION
    gsap.to('h1', {
        opacity: 1,
        duration: 1.5,
        y: 0,
        ease: "back.out(1.7)"
    });

    // HEART ANIMATION
    gsap.from('.heart-decoration', {
        scale: 0,
        duration: 1,
        ease: "elastic.out(1, 0.4)"
    });

    // BUTTON ANIMATION
    gsap.to('.cta-button', {
        opacity: 1,
        duration: 1.5,
        delay: 1,
        y: 0,
        ease: "back.out(1.7)"
    });

    // TYPING EFFECT
    typeGreeting();

    // FLOATING EMOJIS
    setInterval(createFloating, 700);

});

/* BUTTON HOVER EFFECTS */

document.querySelectorAll('.cta-button').forEach(button => {

    button.addEventListener('mouseenter', () => {
        gsap.to(button, {
            scale: 1.08,
            duration: 0.3
        });
    });

    button.addEventListener('mouseleave', () => {
        gsap.to(button, {
            scale: 1,
            duration: 0.3
        });
    });

    /* PAGE TRANSITION */

    button.addEventListener('click', () => {

        button.disabled = true;

        gsap.to('body', {
            opacity: 0,
            duration: 0.8,

            onComplete: () => {
                window.location.href = 'cause.html';
            }
        });

    });

});
