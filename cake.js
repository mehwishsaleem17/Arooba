const container = document.getElementById("birthday-animation");

// Romantic birthday decorations
const decorations = [
    "💗", "💗", "💗"
];

// Pastel pink and golden colors
const confettiColors = [
    "#FFB6C1",
    "#FF69B4",
    "#FFD700",
    "#9370DB",
    "#87CEEB",
    "#FF6B6B",
    "#FFFFFF"
];

// Create floating decorations
function createDecoration() {

    const item = document.createElement("span");

    item.className = "floating-item";

    const isConfetti = Math.random() > 0.55;

    if (isConfetti) {

        item.classList.add("confetti-strip");

        item.style.backgroundColor =
            confettiColors[
                Math.floor(Math.random() * confettiColors.length)
            ];

        item.style.width = (3 + Math.random() * 4) + "px";

        item.style.height = (12 + Math.random() * 18) + "px";

        item.style.borderRadius = "3px";

    } else {

        item.textContent =
            decorations[
                Math.floor(Math.random() * decorations.length)
            ];

        item.style.fontSize = (22 + Math.random() * 20) + "px";
    }

    item.style.left = Math.random() * 100 + "vw";

    const duration = 7 + Math.random() * 5;

    item.style.animationDuration = duration + "s";

    container.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, duration * 1000);
}

// Continuously create decorations
setInterval(createDecoration, 300);

const flames=document.querySelectorAll(".flame");

const message=document.getElementById("cakeMessage");

document.getElementById("blow").onclick=function(){

flames.forEach(flame=>{

flame.style.display="none";

});

message.style.display="block";

};

document.getElementById("cakeNext").onclick=function(){

window.location.href="letter.html";

};