const btn = document.getElementById("wishBtn");
const messageBox = document.getElementById("messageBox");

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

// Resize canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let confetti = [];

btn.addEventListener("click", () => {
    messageBox.classList.remove("hidden");
    startConfetti();

    // SET YOUR GIF AS BACKGROUND
    document.body.style.backgroundImage =
        "url('https://64.media.tumblr.com/b5be4d1bb10912e5b1cd306ae67f7df2/1063c3c8b468a9e2-ce/s540x810/0cec41a29a7ed6d8c2c28d93aea5ed79d280e436.gif')";
});

// Confetti
function startConfetti() {
    confetti = [];
    for (let i = 0; i < 150; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 6 + 2,
            d: Math.random() * 4 + 1,
            color: randomColor()
        });
    }
    animate();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = c.color;
        ctx.fill();

        c.y += c.d;
        if (c.y > canvas.height) c.y = 0;
    });

    requestAnimationFrame(animate);
}

function randomColor() {
    const colors = ["#ff4d6d", "#ffd166", "#06d6a0", "#118ab2", "#ef476f"];
    return colors[Math.floor(Math.random() * colors.length)];
}
