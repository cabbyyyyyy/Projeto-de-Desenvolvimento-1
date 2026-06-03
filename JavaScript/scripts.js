
const body = document.body;
const lightIcon = document.getElementById('light-icon');
const darkIcon = document.getElementById('dark-icon');


const savedTheme = localStorage.getItem('theme');

function applyTheme(theme) {
    const isLight = theme === 'light';
    body.classList.toggle('light-theme', isLight);
    body.classList.toggle('dark-theme', !isLight);
    localStorage.setItem('theme', theme);
}

if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme);
} else {
    applyTheme('dark');
}


function activateButton(button) {
    button.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            button.click();
        }
    });
}


lightIcon.addEventListener('click', () => applyTheme('light'));
darkIcon.addEventListener('click', () => applyTheme('dark'));
activateButton(lightIcon);
activateButton(darkIcon);

function verificarRespostas() {
    let score = 0;

    if (document.getElementById("q1-certa").checked) {
        score = score + 1;
    }
    if (document.getElementById("q2-certa").checked) {
        score = score + 1;
    }
    if (document.getElementById("q3-certa").checked) {
        score = score + 1;
    }

    document.getElementById("pontuacao").innerText = "Você acertou " + score + " de 3 questões!";
    document.getElementById("respostas").style.display = "block";
}