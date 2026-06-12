document.addEventListener("DOMContentLoaded", () => {

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        if (link.href === window.location.href) {
            link.style.color = "#e9d5ff";
            link.style.fontWeight = "700";
        }
    });

    const cards = document.querySelectorAll(
        ".feature-item, .about-section .container, .team-section .container, .contact-section .container"
    );

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    });

    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "all 0.8s ease";
        observer.observe(card);
    });

});

function calculateForce() {
    const mass = Number(document.getElementById("mass").value);
    const acceleration = Number(document.getElementById("acceleration").value);

    if (!mass || !acceleration) {
        document.getElementById("forceResult").innerHTML =
            "Please enter valid values.";
        return;
    }

    const force = mass * acceleration;

    document.getElementById("forceResult").innerHTML =
        `Force = ${force.toFixed(2)} N`;
}

function calculateSpeed() {
    const distance = Number(document.getElementById("distance").value);
    const time = Number(document.getElementById("time").value);

    if (!distance || !time) {
        document.getElementById("speedResult").innerHTML =
            "Please enter valid values.";
        return;
    }

    const speed = distance / time;

    document.getElementById("speedResult").innerHTML =
        `Speed = ${speed.toFixed(2)} m/s`;
}

function calculateDensity() {
    const mass = Number(document.getElementById("massDensity").value);
    const volume = Number(document.getElementById("volume").value);

    if (!mass || !volume) {
        document.getElementById("densityResult").innerHTML =
            "Please enter valid values.";
        return;
    }

    const density = mass / volume;

    document.getElementById("densityResult").innerHTML =
        `Density = ${density.toFixed(2)} kg/m³`;
}

const physicsFacts = [
    "Light travels at 299,792,458 m/s.",
    "Sound cannot travel through a vacuum.",
    "Gravity on the Moon is about 1/6 of Earth's.",
    "Albert Einstein won the Nobel Prize in 1921.",
    "Energy cannot be created or destroyed."
];

function showRandomFact() {
    const factElement = document.getElementById("fact");

    if (!factElement) return;

    const randomFact =
        physicsFacts[Math.floor(Math.random() * physicsFacts.length)];

    factElement.innerHTML = randomFact;
}

setInterval(showRandomFact, 5000);

let score = 0;

function checkAnswer(button, correct) {

    const parent = button.parentElement;
    const buttons = parent.querySelectorAll("button");

    buttons.forEach(btn => {
        btn.disabled = true;
    });

    if (correct) {
        button.style.background = "#22c55e";
        score++;
    } else {
        button.style.background = "#ef4444";
    }

    const scoreElement = document.getElementById("quizScore");

    if (scoreElement) {
        scoreElement.innerHTML = `Score: ${score}`;
    }
}