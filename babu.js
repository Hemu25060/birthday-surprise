// =========================
// Happy Birthday Babu ❤️
// Part 1
// =========================

const typing = document.getElementById("typing");
const startBtn = document.getElementById("startBtn");

const hero = document.querySelector(".hero");
const giftSection = document.getElementById("giftSection");
const cakeSection = document.getElementById("cakeSection");
const letterSection = document.getElementById("letter");
const gallerySection = document.getElementById("gallery");
const finalSection = document.getElementById("final");

const gift = document.getElementById("gift");


const text = `Dear Babu ❤️

Today is all about you.

May your smile always stay beautiful,
your dreams come true,
and your heart always be filled with happiness.

Happy Birthday My Princess. 🎂💖`;

let index = 0;

// =========================
// Typing Animation
// =========================

function typeWriter() {

    if (index < text.length) {

        typing.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter, 40);

    }

}

window.onload = () => {

    typeWriter();

};

// =========================
// Open Surprise
// =========================

startBtn.addEventListener("click", () => {

    hero.style.display = "none";

    giftSection.classList.remove("hidden");

    

});

// =========================
// Floating Hearts
// =========================

function createHeart() {

    const heart = document.createElement("span");

    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (4 + Math.random() * 5) + "s";

    heart.style.fontSize =
        (20 + Math.random() * 20) + "px";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}

setInterval(createHeart, 300);

// =========================
// Balloons
// =========================

function createBalloon() {

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.style.left = Math.random() * 100 + "vw";

    balloon.style.background =
        `hsl(${Math.random() * 360},90%,65%)`;

    balloon.style.animationDuration =
        (8 + Math.random() * 6) + "s";

    document.body.appendChild(balloon);

    setTimeout(() => {

        balloon.remove();

    }, 15000);

}

setInterval(createBalloon, 1800);
// =========================
// Gift Click Animation
// =========================

gift.addEventListener("click", () => {

    gift.style.pointerEvents = "none";

    gift.classList.add("zoomIn");

    createFireworks();

    setTimeout(() => {

        giftSection.classList.add("hidden");

        cakeSection.classList.remove("hidden");

        cakeSection.classList.add("fadeIn");

    }, 2500);

    setTimeout(() => {

        cakeSection.classList.add("hidden");

        letterSection.classList.remove("hidden");

        letterSection.classList.add("fadeIn");

    }, 7000);

    setTimeout(() => {

        letterSection.classList.add("hidden");

        gallerySection.classList.remove("hidden");

        gallerySection.classList.add("fadeIn");

        startSlideshow();

    }, 14000);

    setTimeout(() => {

        gallerySection.classList.add("hidden");

        finalSection.classList.remove("hidden");

        finalSection.classList.add("zoomIn");

        createFireworks();

    }, 22000);

});

// =========================
// Fireworks
// =========================

function createFireworks(){

    for(let i=0;i<120;i++){

        const fire=document.createElement("div");

        fire.className="firework";

        fire.style.left=Math.random()*100+"vw";

        fire.style.top=Math.random()*100+"vh";

        fire.style.background=
        `hsl(${Math.random()*360},100%,60%)`;

        fire.style.animationDelay=
        Math.random()+"s";

        document.body.appendChild(fire);

        setTimeout(()=>{

            fire.remove();

        },1500);

    }

}
// =========================
// Photo Slideshow
// =========================

let currentSlide = 0;

function startSlideshow() {

    const slides = document.querySelectorAll(".slider img");

    if (slides.length === 0) return;

    slides.forEach((img, index) => {

        img.style.display = index === 0 ? "block" : "none";

    });

    setInterval(() => {

        slides[currentSlide].style.display = "none";

        currentSlide++;

        if (currentSlide >= slides.length) {

            currentSlide = 0;

        }

        slides[currentSlide].style.display = "block";

    }, 3000);

}

// =========================
// Final Heart Burst
// =========================

function heartBurst() {

    for (let i = 0; i < 50; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "💖";

        heart.style.position = "fixed";
        heart.style.left = (window.innerWidth / 2) + "px";
        heart.style.top = (window.innerHeight / 2) + "px";
        heart.style.fontSize = (20 + Math.random() * 25) + "px";
        heart.style.pointerEvents = "none";
        heart.style.transition = "all 2s ease";

        document.body.appendChild(heart);

        setTimeout(() => {

            const x = (Math.random() - 0.5) * 900;
            const y = (Math.random() - 0.5) * 900;

            heart.style.transform =
                `translate(${x}px, ${y}px) rotate(${Math.random()*720}deg)`;

            heart.style.opacity = "0";

        }, 50);

        setTimeout(() => {

            heart.remove();

        }, 2200);

    }

}

// =========================
// Final Animation
// =========================

setInterval(() => {

    if (!finalSection.classList.contains("hidden")) {

        heartBurst();

        createFireworks();

    }

}, 5000);

console.log("🎂 Happy Birthday Babu ❤️ Website Loaded Successfully!");