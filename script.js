const openButton = document.getElementById("openButton");

const opening = document.getElementById("opening");
const letterSection = document.getElementById("letterSection");

const heartsContainer = document.querySelector(".floating-hearts");

const musicButton = document.getElementById("musicButton");
const music = document.getElementById("birthdayMusic");


// Open the surprise
openButton.addEventListener("click", function () {

    opening.classList.add("hidden");

    letterSection.classList.remove("hidden");

    createHearts();

});


// Create floating hearts
function createHearts() {

    setInterval(function () {

        const heart = document.createElement("div");

        heart.classList.add("floating-heart");

        heart.textContent = "♥";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (15 + Math.random() * 30) + "px";

        heart.style.animationDuration =
            (5 + Math.random() * 6) + "s";

        heartsContainer.appendChild(heart);


        setTimeout(function () {
            heart.remove();
        }, 11000);

    }, 500);

}


// Music button
musicButton.addEventListener("click", function () {

    if (music.paused) {

        music.play();

        musicButton.textContent = "⏸ Pause Our Song";

    } else {

        music.pause();

        musicButton.textContent = "🎵 Play Our Song";

    }

});