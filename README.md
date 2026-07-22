# 🎮 Nombre Mystère

Un mini-jeu web interactif où l’utilisateur doit deviner un nombre aléatoire entre 1 et 100 généré par l’ordinateur.
Le jeu inclut un système de score, des animations, des effets sonores, un meilleur score sauvegardé et une interface moderne.

Ce projet est développé en HTML, CSS et JavaScript pur (Vanilla JS) afin d’illustrer la manipulation du DOM, la logique de jeu et l’amélioration de l’expérience utilisateur.

---

## 📸 Aperçu

Le joueur doit trouver le nombre mystère en utilisant des indices :

- 📉 Trop petit
- 📈 Trop grand

Chaque mauvaise tentative réduit le score.

Objectif : trouver le nombre avec le meilleur score possible.

---

## Screenshots

### Loader Screen

![Home](screenshots/loader.png)

### Home Screen

![Home](screenshots/home_screen.png)

### Help Screen

![Service Details](screenshots/help_screen.png)

### Play Screen

![Service Details](screenshots/play_screen.png)

### Victory Screen

![Service List](screenshots/victory_screen.png)

### Tablet Screen

![Estimation](screenshots/tablet_screen.png)

### Mobile Screen

![Estimation](screenshots/mobile_screen.png)

### Lighthouse Screen

![Estimation](screenshots/lighthouse.png)

---

## 🚀 Fonctionnalités

### 🎯 Logique de jeu

- Génération d’un nombre aléatoire entre 1 et 100
- Vérification de la saisie utilisateur
- Indication :
  - Trop petit
  - Trop grand
- Gestion du Game Over
- Détection de victoire

### 🏆 Système de score

- Score initial : 20
- Chaque erreur retire 2 points
- Sauvegarde du meilleur score dans le LocalStorage

### 🎨 Expérience utilisateur (UX)

Le projet met l'accent sur la "juiciness" du jeu, c'est-à-dire des retours visuels et sonores pour améliorer l’expérience :

- Loader animé au lancement
- Animation de victoire
- Animation de shake sur erreur
- Animation du score
- Confettis lors de la victoire
- Scroll automatique sur mobile

### 🔊 Effets sonores

Quatre sons sont utilisés pour renforcer l’interaction :

- clic
- erreur
- victoire
- défaite

Un bouton permet de couper ou activer les sons.

### 📜 Modal d’instructions

Une fenêtre modale explique les règles du jeu :

- comment jouer
- comment gagner
- stratégie recommandée

Fermeture possible :

- clic extérieur
- touche ESC

---

## 🧱 Architecture du projet

nombre-mystere/
│
├── index.html
│
├── assets
│   ├── css
│   │   └── style.css
│   │
│   ├── js
│   │   └── script.js
│   │
│   └── images
│       ├── question-circle-svgrepo-com.svg
│       └── refresh-svgrepo-com.svg
│
└── README.md

---

## ⚙️ Technologies utilisées

| Technologie | Rôle |
| :--- | :--- |
| HTML5 | Structure de l’interface |
| CSS3 | Mise en forme et animations |
| JavaScript (Vanilla) | Logique du jeu et interactions |
| LocalStorage | Sauvegarde du meilleur score |
| Canvas Confetti | Animation de victoire |

---

## Technical Highlights

- Input validation
- DOM State Updates
- LocalStorage persistence
- Audio Management
- Animations
- Responsive Layout

---

## 📦 Librairies externes

- Confetti animation
- canvas-confetti

CDN utilisé :

```bash
https://cdn.jsdelivr.net/npm/canvas-confetti
```

Utilisé pour afficher une explosion de confettis lors de la victoire.

---

## 🧠 Logique principale du jeu

### Génération du nombre mystère

```Js
let secretNumber = Math.trunc(Math.random() * 100) + 1;
```

### Gestion des tentatives

Chaque tentative :

1. Vérifie la validité de l’entrée
2. Compare avec le nombre mystère
3. Met à jour le score
4. Affiche un message utilisateur

### Gestion du score

```Js
score -= 2;
scoreElement.textContent = score;
```

Sauvegarde du meilleur score

```Js
localStorage.setItem("highscore", highScore);
```

Cela permet de conserver la performance même après rechargement de la page.

### 🔊 Gestion des sons

Les sons sont stockés dans un objet :

```Js
const sounds = {
  success,
  error,
  click,
  lose
}
```

Fonction générique :

```Js
playSound("success")
```

### 🔄 Reset du jeu

Le bouton reset recharge simplement la page :

```Js
location.reload()
```

Cela garantit un reset complet de l’état du jeu.

Un bouton permet d'activer ou désactiver tous les sons.

---

## Live Demo

```bash
https://delguessnumber.netlify.app/
```
---

## 🖥️ Compatibilité

Le jeu fonctionne sur :

- Chrome
- Firefox
- Edge
- Safari

Optimisé également pour mobile.

---

## 💡 Améliorations possibles

Pour faire évoluer le projet :

### Gameplay

- ajouter plusieurs niveaux
- ajouter un chronomètre
- ajouter un mode difficile (1 à 1000)
  
### UX

- animation du nombre mystère
- historique des tentatives
- classement des joueurs
  
### Technique

- refactorisation en modules JS
- architecture MVC
- conversion en application React

---

## 📚 Objectifs pédagogiques

Ce projet permet d’apprendre :

- manipulation du DOM
- gestion des événements
- logique conditionnelle
- utilisation du LocalStorage
- amélioration de l’UX avec des animations
- structuration d’un projet front-end
---

## 👨‍💻 Auteur

Delfred Fossi
Développeur Fullstack & DevOps junior.

## 📄 Licence

This project is open-source and available under the MIT License.
