// Confetti
function createConfetti() {
    const conf = document.createElement('div');
    conf.classList.add('confetti');
    conf.style.left = Math.random() * window.innerWidth + 'px';
    conf.style.backgroundColor = `hsl(${Math.random() * 360},100%,50%)`;
    document.body.appendChild(conf);
    setTimeout(() => conf.remove(), 5000);
}
setInterval(createConfetti, 150);

function showMessage() {
    window.location.href = "message.html";
}
