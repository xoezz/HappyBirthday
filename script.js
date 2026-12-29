
/* CUSTOM CURSOR */
const cursor = document.querySelector('.cursor');

if (cursor && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
}

/* FLOATING ELEMENTS */
const floatingElements = ['💗', '💕', '💖', '🌸', '✨', '🎀', '💞'];

function createFloating() {
    const element = document.createElement('div');

    element.className = 'floating';
    element.textContent =
        floatingElements[Math.floor(Math.random() * floatingElements.length)];

    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = '100vh';
    element.style.fontSize = (Math.random() * 20 + 18) + 'px';

    document.body.appendChild(element);

    gsap.to(element, {
        y: -window.innerHeight - 100,
        x: Math.random() * 150 - 75,
        rotation: Math.random() * 360,
        duration: Math.random() * 5 + 5,
        opacity: 0.9,
        ease: "none",
        onComplete: () => element.remove()
    });
}

/* TYPEWRITER EFFECT */
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Mengetik teks sambil mempertahankan HTML,
// termasuk span dan br pada judul.
async function typeNode(sourceNode, targetParent, speed) {
    if (sourceNode.nodeType === Node.TEXT_NODE) {
        const newText = document.createTextNode('');
        targetParent.appendChild(newText);

        const text = sourceNode.textContent;

        for (const character of text) {
            newText.textContent += character;
            await wait(speed);
        }

        return;
    }

    if (sourceNode.nodeType === Node.ELEMENT_NODE) {
        const newElement = sourceNode.cloneNode(false);
        targetParent.appendChild(newElement);

        for (const child of Array.from(sourceNode.childNodes)) {
            await typeNode(child, newElement, speed);
        }
    }
}

async function typeElement(element, speed = 45) {
    if (!element) return;

    const originalNodes = Array.from(element.childNodes)
        .map(node => node.cloneNode(true));

    element.innerHTML = '';
    element.style.visibility = 'visible';
    element.style.opacity = '1';

    for (const node of originalNodes) {
        await typeNode(node, element, speed);
    }
}

async function startTypingSequence() {
    const topDecoration = document.querySelector('.top-decoration');
    const heart = document.querySelector('.heart-decoration');
    const title = document.querySelector('h1');
    const divider = document.querySelector('.divider');
    const greeting = document.querySelector('.greeting');
    const subtitle = document.querySelector('.subtitle');
    const button = document.querySelector('.cta-button');
    const bottomDecoration = document.querySelector('.bottom-decoration');

    // 1. Tulisan paling atas
    await typeElement(topDecoration, 45);
    await wait(300);

    // 2. Hati muncul
    if (heart) {
        heart.style.visibility = 'visible';
        gsap.fromTo(heart,
            { scale: 0 },
            { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)" }
        );
    }

    await wait(500);

    // 3. Judul dan nama Natha
    await typeElement(title, 65);
    await wait(300);

    // 4. Garis pemisah
    if (divider) {
        divider.style.visibility = 'visible';
        gsap.from(divider, {
            scaleX: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    }

    await wait(300);

    // 5. Greeting
    if (greeting) {
        greeting.textContent = '';
        greeting.style.visibility = 'visible';

        const greetingText = `Haloo Sayangkuuu! Kenapa kamuu cantiik bangeett, lucuu bangeett, gemees bangeett, 
        baiik bangeett, sabaar bangeett, sempurnaa banget siii?! Akuu sayaangg kamuu bangeettt sayaangg.
Pokoknyaa kamuu berhak dapet semuaa kasih sayaang di duniaa inii sayaangg, titik! 💖`;

        for (const character of greetingText) {
            greeting.textContent += character;
            await wait(40);
        }
    }

    await wait(400);

    // 6. Subtitle
    await typeElement(subtitle, 35);
    await wait(400);

    // 7. Tombol
    if (button) {
        button.style.visibility = 'visible';

        gsap.fromTo(button,
            { opacity: 0, y: 25, scale: 0.9 },
            { opacity: 1, y: 0, scale: 1, duration: 1, ease: "back.out(1.7)" }
        );

        const buttonText = button.innerHTML;
        button.innerHTML = '';

        // Ketik tulisan tombol, tetap pertahankan span hati
        const temporary = document.createElement('div');
        temporary.innerHTML = buttonText;

        await typeNode(temporary, button, 65);
    }

    await wait(400);

    // 8. Tulisan penutup
    await typeElement(bottomDecoration, 40);
}

/* INITIALIZE */
window.addEventListener('load', () => {
    startTypingSequence();

    // Floating decorations
    setInterval(createFloating, 700);
});

/* BUTTON HOVER AND CLICK */
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('mouseenter', () => {
        gsap.to(button, { scale: 1.08, duration: 0.3 });
    });

    button.addEventListener('mouseleave', () => {
        gsap.to(button, { scale: 1, duration: 0.3 });
    });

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
