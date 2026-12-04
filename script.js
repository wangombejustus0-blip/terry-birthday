

const checkbox = document.getElementById("wifeCheck");
const ageInput = document.getElementById("age");
const loginBtn = document.getElementById("loginBtn");
const message = document.getElementById("message");

// Floating birthday decorations
const floating = document.getElementById("floating");

const decorations = [
    "❤️‍🔥", "😘", "♥️", "🥳",
    "🎂", "🎁", "❤️", "🎈"
];

function createDecoration() {
    const item = document.createElement("span");

    item.classList.add("floating");

    item.textContent =
        decorations[Math.floor(Math.random() * decorations.length)];

    item.style.left = Math.random() * 100 + "vw";
    item.style.fontSize = (18 + Math.random() * 22) + "px";
    item.style.animationDuration = (5 + Math.random() * 7) + "s";

    floating.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 12000);
}

setInterval(createDecoration, 450);


// Login verification
loginBtn.addEventListener("click", function () {

    message.style.color = "#800020";

    if (!checkbox.checked) {
        message.textContent = "😭🥲Verification failed ❌";
        return;
    }

    const age = ageInput.value.trim();

    if (age === "" || !/^\d+$/.test(age) || Number(age) !== 20) {
        message.textContent = "🥱💁‍♂️🙆‍♀️Access denied 🔒🤦‍♂️";
        return;
    }

    message.style.color = "green";
    message.textContent = "🥳😂Access granted🫡 ❤️";

    loginBtn.disabled = true;

    setTimeout(() => {
        window.location.href = "page2.html";
    }, 2000);

});


