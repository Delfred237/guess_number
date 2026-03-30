"use strict";

const sounds = {
  success: document.querySelector("#sound-success"),
  error: document.querySelector("#sound-error"),
  click: document.querySelector("#sound-click"),
  lose: document.querySelector("#sound-lose"),
};

const playSound = (soundName) => {
  const s = sounds[soundName];
  if (s) {
    s.currentTime = 0; // Reset pour pouvoir rejouer immédiatement
    s.play().catch((e) => console.log("Audio interact block:", e));
  }
};

// starting loader
window.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  const progressBar = document.getElementById("progressBar");
  const statusText = document.getElementById("loaderStatus");

  const messages = [
    "Chargement des algorithmes...",
    "Génération du nombre mystère...",
    "Sécurisation de la base de données...",
    "Prêt pour le défi !",
  ];

  let progress = 0;
  let messageIndex = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 15; // Progression aléatoire pour faire "vrai"

    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add("loader-hidden");
      }, 500);
    }

    // Mise à jour de la barre et du texte
    progressBar.style.width = `${progress}%`;

    // Change de message en fonction de la progression
    if (
      progress > (messageIndex + 1) * 25 &&
      messageIndex < messages.length - 1
    ) {
      messageIndex++;
      statusText.textContent = messages[messageIndex];
    }
  }, 500);
});

let secretNumber = Math.trunc(Math.random() * 100) + 1;
let score = 20;
let highScore = localStorage.getItem("highscore") || 0;

// Sélecteurs
const guessInput = document.querySelector("#guessInput");
const guessButton = document.querySelector("#guessButton");
const messageElement = document.querySelector(".message");
const scoreElement = document.querySelector("#scoreValue");
const randomNumberElement = document.querySelector(".random-number");
const highScoreElement = document.querySelector("#bestScoreValue");
const btnModal = document.querySelector(".btn-modal");
const instruction = document.querySelector(".instruction");
const overlayModal = document.querySelector(".overlay-modal");

highScoreElement.textContent = highScore;

// --- FONCTIONS DE "JUICINESS" ---

const triggerWin = () => {
  messageElement.textContent = "🏆 VICTOIRE ÉPIQUE !";
  messageElement.style.color = "#10b981";
  randomNumberElement.textContent = secretNumber;
  randomNumberElement.classList.add("win-anim");
  guessButton.disabled = true;

  // Explosion de confettis (le Juice !)
  confetti({
    particleCount: 350,
    spread: 150,
    origin: { y: 0.6 },
    colors: ["#6366f1", "#10b981", "#ffffff"],
  });
};

const triggerWrong = (msg) => {
  messageElement.textContent = msg;
  messageElement.style.color = "#ef4444";

  // Shake l'input
  guessInput.classList.add("shake");
  setTimeout(() => guessInput.classList.remove("shake"), 400);

  // Animation du score
  score -= 2;
  scoreElement.textContent = score;
  scoreElement.classList.add("score-pop");
  setTimeout(() => scoreElement.classList.remove("score-pop"), 400);
};

// --- LOGIQUE DE JEU ---

guessButton.addEventListener("click", function () {
  const userGuess = Number(guessInput.value);

  // 1. Validation de base
  if (!userGuess || userGuess < 1 || userGuess > 100) {
    triggerWrong("Entrez un nombre entre 1 et 100 !");
    return;
  }

  // 2. Victoire
  if (userGuess === secretNumber) {
    playSound("success");
    triggerWin();
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highscore", highScore);
      highScoreElement.textContent = highScore;
    }
  }
  // 3. Échec (Game Over)
  else if (score <= 2) {
    playSound("lose");
    messageElement.textContent = "💥 Game Over !";
    scoreElement.textContent = 0;
    guessButton.disabled = true;
    randomNumberElement.textContent = secretNumber;
  }
  // 4. Trop haut / Trop bas
  else {
    playSound("error");
    triggerWrong(
      userGuess < secretNumber ? "📉 Trop petit..." : "📈 Trop grand...",
    );
  }

  if (window.innerWidth < 600) {
    messageElement.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

// Gérer la touche Entrée pour la fluidité
guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") guessButton.click();
});

// Reset propre
document.querySelector("#refreshButton").addEventListener("click", () => {
  playSound("click");
  location.reload(); // Méthode la plus simple pour un reset complet "propre"
});

// MODAL

const closeModal = function () {
  instruction.classList.add("hidden");
  overlayModal.classList.add("hidden");
};

const openModal = function () {
  instruction.classList.remove("hidden");
  overlayModal.classList.remove("hidden");
};

btnModal.addEventListener("click", openModal);
overlayModal.addEventListener("click", closeModal);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !instruction.classList.contains("hidden")) {
    closeModal();
  }
});

let isMuted = false;
const muteBtn = document.querySelector("#muteBtn");

muteBtn.addEventListener("click", () => {
  isMuted = !isMuted;
  muteBtn.textContent = isMuted ? "🔇" : "🔊";
  // On coupe tous les volumes
  Object.values(sounds).forEach((s) => (s.muted = isMuted));
});
