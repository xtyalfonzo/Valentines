function moveButton() {
    const nope = document.getElementById('nope');
    nope.volume = 0.2;
    nope.pause();
    nope.currentTime = 0;
    nope.play();

    const btn = document.getElementById('noButton');
    
    const phrases = [
        "Are you sure?",
        "Think again!",
        "Come on, say yes!",
        "Don't be shy!",
        "Come on baby!"
    ];

    const randomIndex = Math.floor(Math.random() * phrases.length);
    btn.innerText = phrases[randomIndex];

    btn.style.position = 'absolute';
    const x = Math.random() * (window.innerWidth - btn.offsetWidth);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight);

    btn.style.left = x + 'px';  
    btn.style.top = y + 'px';   
}

function accept() {
    const song = document.getElementById('soundYes');
    song.volume = 0.3;
    song.play();

    document.getElementById('question').innerHTML = "Yay! ❤️";
    document.getElementById('noButton').style.display = 'none';

    const img = document.querySelector('img');
    img.src = 'images/celebration.gif'; 

    document.body.style.backgroundColor = '#ffcccc';
    img.style.transform = 'scale(1.2)';

    setInterval(createConfetti, 200); 
}

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    confetti.innerText = "❤️"; 

    confetti.style.fontSize = "40px"    
    confetti.style.left = Math.random() * 100 + "vw";
    
    const fallDuration = Math.random() * 5 + 5;
    confetti.style.animationDuration = fallDuration + "s";

    document.body.appendChild(confetti);

    setTimeout(() => {
        confetti.remove();
    }, fallDuration * 1000); 
}