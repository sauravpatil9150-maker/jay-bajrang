
let startTime;
let timerInterval;

document.getElementById('registerBtn').addEventListener('click', function() {
    const name = document.getElementById('regName').value.trim();
    if(name === "") {
        alert("कृपया नाव टाका.");
        return;
    }
    document.querySelector('.card').style.display = 'none';
    document.querySelector('.timer-section').style.display = 'block';
    startTime = new Date();
    timerInterval = setInterval(updateTimer, 1000);
});

document.getElementById('stopBtn').addEventListener('click', function() {
    clearInterval(timerInterval);
    alert('वेळ थांबवली गेली.');
});

function updateTimer() {
    const now = new Date();
    const diff = now - startTime;
    const hours = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2,'0');
    const minutes = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2,'0');
    const seconds = String(Math.floor((diff / 1000) % 60)).padStart(2,'0');
    document.getElementById('timerDisplay').textContent = `${hours}:${minutes}:${seconds}`;
}
