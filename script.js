/* ================= ELEMENT REFERENCES ================= */
const scenes = document.querySelectorAll(".scene");
const startBtn = document.getElementById("startBtn");
const bgMusic = document.getElementById("bgMusic");
const floatingLayer = document.getElementById("floating-layer");

const finalMessageScene = document.getElementById("finalMessageScene");
const chocoBtn = document.getElementById("chocoBtn");
const chocolateGiftScene = document.getElementById("chocolateGiftScene");
const chocoGrid = document.getElementById("chocoGrid");

/* ================= STATE ================= */
let currentSceneIndex = 0;
let sceneIntervalTimer = null;
const SCENE_DURATION = 13000;

/* ================= FLOATING EMOJIS ================= */
const floatingEmojis = ["🍫", "🤎", "✨", "💫"];

function createFloatingEmoji() {
    const emoji = document.createElement("div");
    emoji.innerText = floatingEmojis[Math.floor(Math.random() * floatingEmojis.length)];
    emoji.style.position = "absolute";
    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.top = "110vh";
    emoji.style.fontSize = 20 + Math.random() * 30 + "px";
    emoji.style.opacity = "0.7";
    emoji.style.animation = "floatUp 14s linear";

    floatingLayer.appendChild(emoji);

    setTimeout(() => {
        emoji.remove();
    }, 20000);
}

setInterval(createFloatingEmoji, 400);

const floatStyle = document.createElement("style");
floatStyle.innerHTML = `
@keyframes floatUp {
    from { transform: translateY(0); }
    to { transform: translateY(-140vh); }
}`;
document.head.appendChild(floatStyle);

/* ================= TYPING ================= */
function typeText(el, text, speed) {
    el.textContent = "";
    let i = 0;

    const interval = setInterval(() => {
        el.textContent += text.charAt(i);
        i++;
        if (i >= text.length) clearInterval(interval);
    }, speed);
}

function runTypingForScene(scene) {
    scene.querySelectorAll(".typing").forEach(el => {
        typeText(el, el.getAttribute("data-text"), 55);
    });
}

/* ================= SCENE CONTROL ================= */
function showSceneByIndex(index) {
    scenes.forEach(scene => scene.classList.remove("active"));
    scenes[index].classList.add("active");
    runTypingForScene(scenes[index]);
}

/* ================= STORY FLOW ================= */
function startStoryFlow() {
    bgMusic.volume = 0.35;
    bgMusic.play();

    currentSceneIndex = 1;
    showSceneByIndex(currentSceneIndex);

    sceneIntervalTimer = setInterval(() => {
        currentSceneIndex++;

        if (scenes[currentSceneIndex] === finalMessageScene) {
            showSceneByIndex(currentSceneIndex);

            setTimeout(() => {
                chocoBtn.style.display = "inline-block";
            }, 10000);

        } else if (currentSceneIndex < scenes.length) {
            showSceneByIndex(currentSceneIndex);
        } else {
            clearInterval(sceneIntervalTimer);
        }
    }, SCENE_DURATION);
}

/* ================= CHOCOLATE BUTTON ================= */
chocoBtn.addEventListener("click", () => {
    showSceneByIndex([...scenes].indexOf(chocolateGiftScene));
    launchChocolates();
});

/* ================= CHOCOLATE APPEAR (SEQUENTIAL GRID) ================= */
const chocolateImages = [
    "assets/chocolates/choco1.png",
    "assets/chocolates/choco2.png",
    "assets/chocolates/choco3.png",
    "assets/chocolates/choco4.png",
    "assets/chocolates/choco5.png",
    "assets/chocolates/choco6.png",
    "assets/chocolates/choco7.png",
    "assets/chocolates/choco8.png",
    "assets/chocolates/choco9.png",
    "assets/chocolates/choco10.png"
];

function launchChocolates() {
    chocolateImages.forEach((src, index) => {
        setTimeout(() => {
            const img = document.createElement("img");
            img.src = src;
            img.className = "choco-item";
            chocoGrid.appendChild(img);

            if (index === chocolateImages.length - 1) {
                setTimeout(() => {
                    fadeOutMusic();
                }, 10000);
            }
        }, index * 2000);
    });
}

/* ================= MUSIC FADE ================= */
function fadeOutMusic() {
    let volume = bgMusic.volume;

    const fadeInterval = setInterval(() => {
        volume -= 0.03;
        bgMusic.volume = Math.max(volume, 0);

        if (volume <= 0) {
            bgMusic.pause();
            clearInterval(fadeInterval);
        }
    }, 200);
}

/* ================= EVENTS ================= */
startBtn.addEventListener("click", startStoryFlow);

document.addEventListener("DOMContentLoaded", () => {
    showSceneByIndex(0);
});
