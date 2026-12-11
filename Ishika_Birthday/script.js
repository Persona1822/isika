// SCENE MANAGEMENT

const scenes = [
    "welcome",
    "darkRoom",
    "birthday",
    "littleNote",
    "cakeScene",
    "finalNote"
];

function showScene(id) {

    scenes.forEach(sceneId => {

        const scene = document.getElementById(sceneId);

        scene.classList.toggle(
            "active",
            sceneId === id
        );

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// OPEN ENVELOPE

document.getElementById("openEnvelope")
.addEventListener("click", () => {

    showScene("darkRoom");

});


// TURN ON LIGHTS

document.getElementById("turnLights")
.addEventListener("click", () => {

    showScene("birthday");

    celebrate();

});


// NAVIGATION BUTTONS

document.getElementById("toNote")
.addEventListener("click", () => {

    showScene("littleNote");

});

document.getElementById("toCake")
.addEventListener("click", () => {

    showScene("cakeScene");

});

document.getElementById("toFinal")
.addEventListener("click", () => {

    showScene("finalNote");

});


// BLOW CANDLE

document.getElementById("blowCandle")
.addEventListener("click", () => {

    document.getElementById("flame")
    .style.visibility = "hidden";

    document.getElementById("wishResult")
    .textContent =
    "Wish made! May something wonderful find its way to you. 💗";

    const button =
    document.getElementById("blowCandle");

    button.disabled = true;

    button.textContent = "Wish sent! 💖";

    document.getElementById("toFinal")
    .classList.remove("hidden");

    burstHearts();

});


// REPLAY WEBSITE

document.getElementById("replay")
.addEventListener("click", () => {

    document.getElementById("flame")
    .style.visibility = "visible";

    const button =
    document.getElementById("blowCandle");

    button.disabled = false;

    button.textContent = "Blow the candle 🌬️";

    document.getElementById("wishResult")
    .textContent =
    "Your wish is between you and the universe. 💫";

    document.getElementById("toFinal")
    .classList.add("hidden");

    showScene("welcome");

});


// CELEBRATION EFFECT

function celebrate() {

    const symbols = [
        "✦",
        "✧",
        "♡",
        "🎉",
        "💗"
    ];

    for (let i = 0; i < 34; i++) {

        setTimeout(() => {

            const item =
            document.createElement("span");

            item.className = "celebration";

            item.textContent =
            symbols[
                Math.floor(Math.random() * symbols.length)
            ];

            item.style.left =
            Math.random() * 100 + "vw";

            item.style.setProperty(
                "--drift",
                (Math.random() * 150 - 75) + "px"
            );

            document.body.appendChild(item);

            setTimeout(() => {

                item.remove();

            }, 3600);

        }, i * 55);

    }

}


// FLOATING HEARTS

function burstHearts() {

    for (let i = 0; i < 18; i++) {

        setTimeout(() => {

            const heart =
            document.createElement("span");

            heart.className = "celebration";

            heart.textContent =
            ["♡", "💗", "✦"][
                Math.floor(Math.random() * 3)
            ];

            heart.style.left =
            Math.random() * 100 + "vw";

            heart.style.setProperty(
                "--drift",
                (Math.random() * 120 - 60) + "px"
            );

            document.body.appendChild(heart);

            setTimeout(() => {

                heart.remove();

            }, 3600);

        }, i * 70);

    }

}


// CELEBRATION ANIMATION CSS

const sparkleStyle =
document.createElement("style");

sparkleStyle.textContent = `

.celebration {

    position: fixed;

    z-index: 20;

    top: -35px;

    pointer-events: none;

    color: #e77aa3;

    font-size: 22px;

    animation:
    celebrationFall 3.5s ease-in forwards;

}

@keyframes celebrationFall {

    to {

        transform:
        translate3d(var(--drift), 110vh, 0)
        rotate(260deg);

        opacity: 0;

    }

}

`;

document.head.appendChild(sparkleStyle);