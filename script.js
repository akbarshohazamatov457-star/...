// Константы для localStorage
const USER = "username";
const PASS = "password";

// REGISTER
function register() {
    const name = document.getElementById("regName").value.trim();
    const pass = document.getElementById("regPass").value.trim();

    if (!name || !pass) return alert("Hamma maydonni to‘ldiring!");

    localStorage.setItem(USER, name);
    localStorage.setItem(PASS, pass);
    alert("Ro'yxatdan o'tdingiz! ✅");

    // Подставляем в логин
    document.getElementById("logName").value = name;
    document.getElementById("logPass").value = pass;
}

// LOGIN
function login() {
    const name = document.getElementById("logName").value;
    const pass = document.getElementById("logPass").value;

    if (name === localStorage.getItem(USER) && pass === localStorage.getItem(PASS)) {
        window.location.href = "app.html";
    } else {
        alert("Xato! ❌");
    }
}

// APP FUNCTIONS
function speak() {
    const text = document.getElementById("text").value;
    if (!text) return;
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
}

function logout() {
    window.location.href = "index.html";
}