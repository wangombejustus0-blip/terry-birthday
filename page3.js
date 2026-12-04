
const photos = [
    {
        file: "images/tee1.jpg",
        caption: "you've come a long way 🥹"
    },
    {
        file: "images/tee2.jpg",
        caption: "beautiful 😍"
    },
    {
        file: "images/tee3.jpg",
        caption: "i love you 😘😘❤️‍🔥❤️‍🔥"
    },
    {
        file: "images/tee4.jpg",
        caption: "🥹😍❤️‍🔥😘"
    },
    {
        file: "images/tee5.jpg",
        caption: "that day 🥹😘"
    },
    {
        file: "images/tee6.jpg",
        caption: "😌😁"
    },
    {
        file: "images/tee7.jpg",
        caption: "🌝"
    }
];

let current = 0;

const photo = document.getElementById("memoryPhoto");
const caption = document.getElementById("caption");
const frame = document.getElementById("photoFrame");
const progress = document.getElementById("progress");
const finishBtn = document.getElementById("finishBtn");
const finalMessage = document.getElementById("finalMessage");

function showPhoto(index) {
    photo.classList.remove("transition");

    photo.src = photos[index].file;
    caption.textContent = photos[index].caption;
    progress.textContent = `${index + 1} / ${photos.length}`;

    void photo.offsetWidth;
    photo.classList.add("transition");
}

function nextPhoto() {
    current++;

    if (current < photos.length) {
        showPhoto(current);
    } else {
        clearInterval(slideshow);
        finishBtn.hidden = false;
        progress.hidden = true;
    }
}

showPhoto(current);

const slideshow = setInterval(nextPhoto, 5000);

const finale = document.getElementById("birthdayFinale");
const finalText = document.getElementById("finalText");
const fireworks = document.getElementById("fireworks");

function createFireworks() {
    for (let i = 0; i < 65; i++) {
        const spark = document.createElement("span");
        spark.className = "firework";

        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 220;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        spark.style.setProperty("--x", `${x}px`);
        spark.style.setProperty("--y", `${y}px`);
        spark.style.setProperty("--hue", Math.floor(Math.random() * 360));

        fireworks.appendChild(spark);

        setTimeout(() => spark.remove(), 1600);
    }
}

function showFinalMessage(message) {
    finalText.textContent = message;

    finalText.style.animation = "none";
    void finalText.offsetWidth;
    finalText.style.animation = "messageReveal 1.2s ease both";

    createFireworks();
}

finishBtn.addEventListener("click", () => {
    finishBtn.hidden = true;
    finale.hidden = false;

    const messages = [
        "Happy birthday my spicy babes 😘😘❤️‍🔥❤️‍🔥",
        "I will always love you so much 🌞♥️♥️😘😘",
        "Enjoy your day my baby ❤️‍🔥❤️‍🔥❤️‍🔥😘😘"
    ];

    showFinalMessage(messages[0]);

    setTimeout(() => {
        showFinalMessage(messages[1]);
    }, 3500);

    setTimeout(() => {
        showFinalMessage(messages[2]);
    }, 7000);
});

// Continue music from page 2
const song = document.getElementById("birthdaySong");
const musicNotice = document.getElementById("musicNotice");
const playMusic = document.getElementById("playMusic");

const savedSong = sessionStorage.getItem("birthdaySongURL");
const savedTime = Number(sessionStorage.getItem("birthdaySongTime") || 0);

if (savedSong) {
    song.src = savedSong;

    song.addEventListener("loadedmetadata", () => {
        if (Number.isFinite(song.duration) && savedTime < song.duration) {
            song.currentTime = savedTime;
        }

        song.play().then(() => {
            musicNotice.hidden = true;
        }).catch(() => {
            musicNotice.hidden = false;
        });
    }, { once: true });
} else {
    musicNotice.hidden = false;
}

playMusic.addEventListener("click", () => {
    song.play().then(() => {
        musicNotice.hidden = true;
    }).catch(() => {
        musicNotice.hidden = false;
    });
});

// Falling romantic petals
const petals = document.getElementById("petals");
const flowers = ["🌸", "🌹", "🌺", "💮", "❤️", "🌷"];

setInterval(() => {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = flowers[
        Math.floor(Math.random() * flowers.length)
    ];

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (18 + Math.random() * 18) + "px";
    petal.style.animationDuration = (5 + Math.random() * 5) + "s";

    petals.appendChild(petal);

    setTimeout(() => petal.remove(), 10000);
}, 450);

