
// THE BIRTHDAY MESSAGE

const birthdayText = `🥱🌅 Good morning mi reina 😘😘❤️‍🔥❤️‍🔥
Hope you had a wonderful night 🌙

HAPPY BIRTHDAY 🎂 🥳

Today is a day to celebrate you ✨️ you have been outstanding in your teen and you have done great 👌 I just want to wish you a happy birthday 🎂 🥳 🎉 I also want to remind you that you've been a very important person to me to your family 🥹. I'm very proud 👏 of you 🥳 for not giving up on yourself and everybody else 🥹.

As you turn 20 i pray that you get everything you are working for 🤗 i also pray that you overcome all the struggle and stress that you might have or face in the future 💯 don't forget to pray and put God first as you start a new year and I promise 🙏 everything else will work out. My happiness is to see you happy and successful in everything you do and im sure you will. Never give up 🤗 and always know that you have me to talk to whenever you're at your lowest ✨️. I might not give much gifts 😁😅 but always know i will try my best to give whatever I can 🥹 I will always pray for you and im sure at the end everything will be well 🤗

Otherwise 😁 I just wanted to wish you a happy birthday 😁 and have fun make sure umekula poa 😅 enjoy its your day stay happy 😊. Happy birthday my love ❤️‍🔥❤️‍🔥❤️‍🔥
Always know i love you so much ❤️‍🔥❤️‍🔥❤️‍🔥 and im really greatful for the years you've been by my side 🥹🤗

Have a beautiful day 🌞

THANK YOU BABY 😘 FOR BEING THE BEST 🥹`;


// TYPEWRITER EFFECT

const messageBox = document.getElementById("birthdayMessage");
const cursor = document.getElementById("cursor");
const proceedBtn = document.getElementById("proceedBtn");

const characters = Array.from(birthdayText);

let index = 0;

function typeMessage() {

    if (index < characters.length) {

        messageBox.textContent += characters[index];

        index++;

        setTimeout(typeMessage, 22);

    } else {

        cursor.style.display = "none";

        proceedBtn.disabled = false;
        proceedBtn.textContent = "Proceed to pictorial 😁";

    }
}

typeMessage();


// FLOATING EMOJIS

const floatingArea = document.getElementById("floating");

const emojis = [
    "🥳", "🎂", "🎉", "😘",
    "❤️‍🔥", "❣️", "❤️", "💋"
];

function createFloatingEmoji() {

    const emoji = document.createElement("span");

    emoji.className = "floating";

    emoji.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

    emoji.style.left = Math.random() * 100 + "vw";

    emoji.style.fontSize =
        (18 + Math.random() * 20) + "px";

    emoji.style.animationDuration =
        (6 + Math.random() * 6) + "s";

    floatingArea.appendChild(emoji);

    setTimeout(() => {
        emoji.remove();
    }, 12000);
}

setInterval(createFloatingEmoji, 450);


// BACKGROUND MUSIC

const song = document.getElementById("birthdaySong");
const musicNotice = document.getElementById("musicNotice");
const startMusic = document.getElementById("startMusic");

function playBirthdaySong() {

    song.play()
        .then(() => {
            musicNotice.style.display = "none";
        })
        .catch(() => {
            musicNotice.style.display = "block";
        });
}

// Attempt automatic playback immediately.
playBirthdaySong();

// If Chrome blocks autoplay, let her start it with a tap.
startMusic.addEventListener("click", playBirthdaySong);


// NEXT PAGE

function goNext() {
    const song = document.getElementById("birthdaySong");

    if (song) {
        sessionStorage.setItem(
            "birthdaySongURL",
            song.currentSrc || song.src
        );

        sessionStorage.setItem(
            "birthdaySongTime",
            song.currentTime
        );
    }

    window.location.href = "page3.html";
}
