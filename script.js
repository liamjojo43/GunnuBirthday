// ENTER SCREEN
document.getElementById("enter-btn").onclick = () => {
    document.getElementById("enter-screen").style.opacity = "0";
    setTimeout(() => {
        document.getElementById("enter-screen").style.display = "none";
        document.getElementById("content").style.display = "block";
        document.getElementById("bg-music").play();
    }, 700);
};

// Fade-in on scroll
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("appear"); });
}, { threshold: 0.2 });
document.querySelectorAll('.fade-in, .slide-left').forEach(sec => observer.observe(sec));

// Carousel
let index = 0;
setInterval(() => {
    const images = document.querySelectorAll(".carousel img");
    images[index].classList.remove("active");
    index = (index + 1) % images.length;
    images[index].classList.add("active");
}, 3000);

// Music toggle
function toggleMusic() {
    const music = document.getElementById("bg-music");
    if (music.paused) music.play();
    else music.pause();
}

// Reasons list
const reasonsArr = [
    "Your smile that lights up my whole day",
    "Your warm hugs",
    "Your cute little expressions",
    "The way you say my name",
    "How you care so deeply",
    "Your sense of humor",
    "Your love for small things",
    "Your honesty",
    "Your beautiful eyes",
    "How you get excited like a kid sometimes",
    "How you make me feel safe",
    "Your voice that calms my heart",
    "Your kindness",
    "Your laugh",
    "Your passion",
    "Your thoughtfulness",
    "Your silliness",
    "Your intelligence",
    "Your dreams",
    "Your warmth",
    "Obvioulsy your tits",
    "And your beautiful mhh hmmmm😏",
    "You being YOU."
];
document.getElementById("reasons").innerHTML = reasonsArr.map(r => `<li>${r}</li>`).join("");

// Hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";
    heart.innerHTML = "💗";
    document.getElementById("heart-container").appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 500);

// Sparkles Canvas
const sparkleCanvas = document.getElementById("sparkle-canvas");
const ctx = sparkleCanvas.getContext("2d");
sparkleCanvas.width = window.innerWidth;
sparkleCanvas.height = window.innerHeight;
let sparkles = [];
function createSparkle() {
    sparkles.push({
        x: Math.random() * sparkleCanvas.width,
        y: Math.random() * sparkleCanvas.height,
        size: 1 + Math.random() * 2,
        alpha: 0.2 + Math.random() * 0.5
    });
}
function animateSparkles() {
    ctx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
    sparkles.forEach(s => {
        ctx.fillStyle = `rgba(255,180,220,${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
    });
    requestAnimationFrame(animateSparkles);
}
setInterval(createSparkle, 120);
animateSparkles();

// Shooting stars
const starCanvas = document.getElementById("shooting-stars-canvas");
const sCtx = starCanvas.getContext("2d");
starCanvas.width = window.innerWidth;
starCanvas.height = window.innerHeight;
let stars = [];
function createStar() {
    stars.push({
        x: Math.random() * starCanvas.width,
        y: Math.random() * starCanvas.height / 2,
        length: 50 + Math.random() * 50,
        speed: 5 + Math.random() * 5
    });
}
function animateStars() {
    sCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
    stars.forEach((s, i) => {
        sCtx.strokeStyle = 'rgba(255,255,255,0.8)';
        sCtx.lineWidth = 2;
        sCtx.beginPath();
        sCtx.moveTo(s.x, s.y);
        sCtx.lineTo(s.x + s.length, s.y + s.length / 5);
        sCtx.stroke();
        s.x += s.speed;
        s.y += s.speed / 5;
        if (s.x > starCanvas.width || s.y > starCanvas.height) { stars.splice(i, 1); }
    });
    requestAnimationFrame(animateStars);
}
setInterval(createStar, 2000);
animateStars();

// Gift unwrap
let giftOpened = false;

function unwrapGift() {
    if (giftOpened) return;   // prevent double-click weirdness
    giftOpened = true;

    const gift = document.getElementById("gift-box");
    const content = document.getElementById("gift-content");

    // Animate the gift disappearing
    gift.style.transform = 'scale(0) rotate(720deg)';

    // Show the photos after the animation
    setTimeout(() => {
        content.classList.remove('hidden');
        content.style.display = 'block';
    }, 600);
}


// Hearts Game
// New hearts game
let gameScore = 0;
const heartBox = document.getElementById('heart-box');
const heartScoreDisplay = document.getElementById('heart-score');

function spawnHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart-game-heart';
    heart.innerHTML = '💖';

    // Random position inside the heart box
    const boxWidth = heartBox.clientWidth - 50;
    const boxHeight = heartBox.clientHeight - 50;
    heart.style.left = Math.random() * boxWidth + 'px';
    heart.style.top = Math.random() * boxHeight + 'px';

    heartBox.appendChild(heart);

    // Click to collect
    heart.addEventListener('click', () => {
        heart.remove();
        gameScore++;
        heartScoreDisplay.innerText = 'Hearts Collected: ' + gameScore;
        if (gameScore >= 15) {
            const finalWishSection = document.getElementById('final-wish');
            finalWishSection.style.display = 'block';

            // Smooth scroll to the bottom where the video is
            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: 'smooth'
            });

            // Try to autoplay the video
            const video = document.getElementById('birthday-video');
            if (video) {
                video.currentTime = 0; // start from beginning
                const playPromise = video.play();
                if (playPromise !== undefined) {
                    playPromise.catch(err => {
                        // Autoplay might be blocked (e.g. sound on) – do nothing,
                        // she can just tap play manually.
                        console.log('Autoplay blocked, user must press play.', err);
                    });
                }
            }
        }

    });

    // Remove after 5 seconds if not clicked
    setTimeout(() => { heart.remove(); }, 5000);
}


document.addEventListener('DOMContentLoaded', function () {
    var video = document.getElementById('birthday-video');
    video.muted = true;
});



// Spawn a heart every 800ms
setInterval(spawnHeart, 800);

// Collage Burst
document.getElementById('show-collage').onclick = () => {
    const container = document.getElementById('collage-container');
    container.innerHTML = '';
    const photos = [
        'IMG-20251202-WA0003.jpg',
        'IMG-20251202-WA0004.jpg',
        'IMG-20251202-WA0005.jpg',
        'IMG-20251202-WA0006.jpg',
        'IMG-20251202-WA0007.jpg',
        'IMG-20251202-WA0008.jpg',
        'IMG-20251202-WA0009.jpg',
        'IMG-20251202-WA0010.jpg',
        'IMG-20251202-WA0011.jpg',
        'IMG-20251202-WA0012.jpg',
        'IMG-20251202-WA0013.jpg',
        'IMG-20251202-WA0014.jpg',
        'IMG-20251202-WA0015.jpg',
        'IMG-20251202-WA0016.jpg',
        'IMG-20251202-WA0017.jpg',
        'IMG-20251202-WA0018.jpg',
        'IMG-20251202-WA0019.jpg',
        'IMG-20251202-WA0020.jpg',
        'IMG-20251202-WA0021.jpg',
        'IMG-20251202-WA0022.jpg',
        'IMG-20251202-WA0023.jpg',
        'IMG-20251202-WA0024.jpg',
        'IMG-20251202-WA0025.jpg',
        'IMG-20251202-WA0026.jpg',
        'IMG-20251202-WA0027.jpg',
        'IMG-20251202-WA0028.jpg',
        'IMG-20251202-WA0029.jpg',
        'IMG-20251202-WA0030.jpg',
        'IMG-20251202-WA0031.jpg',
        'IMG-20251202-WA0032.jpg'
    ];
    photos.forEach((src, i) => {
        const img = document.createElement('img');
        img.src = src;
        img.className = 'collage-img';
        img.style.top = Math.random() * 60 + '%';
        img.style.left = Math.random() * 60 + '%';
        container.appendChild(img);
        setTimeout(() => { img.style.opacity = 1; img.style.transform = 'scale(1.1) rotate(' + Math.random() * 15 + 'deg)'; }, 100 * i);
    });
};


