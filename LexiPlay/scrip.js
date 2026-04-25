let score = 0;
let currentLevel = 0;

const levels = [
    { prefix: "PA", suffix: "O", correct: "T", options: ["T", "D"] },
    { prefix: "LO", suffix: "O", correct: "D", options: ["B", "D"] },
    { prefix: "CA", suffix: "A", correct: "S", options: ["S", "Z"] }
];

function startApp() {
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    speak("¡Empecemos nuestra misión en Medellín!");
    loadLevel();
}

function loadLevel() {
    if (currentLevel >= levels.length) {
        speak("¡Felicidades, completaste todas las misiones!");
        alert("¡Nivel Finalizado!");
        location.reload(); // Reiniciar App
        return;
    }

    const lv = levels[currentLevel];
    document.getElementById('prefix').innerText = lv.prefix;
    document.getElementById('suffix').innerText = lv.suffix;
    
    const container = document.getElementById('options-container');
    container.innerHTML = '';

    lv.options.forEach(letra => {
        const btn = document.createElement('button');
        btn.className = 'letter-btn';
        btn.innerText = letra;
        btn.onclick = () => validate(letra);
        container.appendChild(btn);
    });

    updateProgress();
}

function validate(choice) {
    if (choice === levels[currentLevel].correct) {
        score += 10;
        document.getElementById('score').innerText = score;
        speak("¡Excelente trabajo!");
        currentLevel++;
        loadLevel();
    } else {
        speak("Casi, inténtalo de nuevo");
    }
}

function updateProgress() {
    const percent = (currentLevel / levels.length) * 100;
    document.getElementById('progress-bar').style.width = percent + "%";
}

function speak(text) {
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = 'es-CO';
    window.speechSynthesis.speak(msg);
}