const field = [];
const fps = 1000 / 60;
let score = 0;
let level = 1;
let asteroidInterval = null;
let gameActive = true;
let gameLoopInterval = null;


const vocabulary = {
  "computer": "компьютер",
  "mouse": "мышь",
  "screen": "экран",
  "language": "язык",
  "code": "код",
  "algorithm": "алгоритм",
  "algebra": "алгебра",
  "geometry": "геометрия",
  "scientist": "ученый",
  "formula": "формула",
  "equation": "уравнение",
  "variable": "переменная",
  "volume": "объем",
  "loop": "цикл",
  "function": "функция",
  "number": "число",
  "digit": "цифра",
  "plus": "плюс",
  "minus": "минус",
  "equal": "равно",
  "sum": "сумма",
  "angle": "угол",
  "area": "площадь",
  "line": "линия",
  "point": "точка",
  "shape": "фигура",
  "data": "данные",
  "input": "ввод",
  "output": "вывод",
  "error": "ошибка",
  "bug": "баг",
  "file": "файл",
  "text": "текст",
  "value": "значение",
  "list": "список",
  "sort": "сортировка",
  "find": "найти",
  "true": "истина",
  "false": "ложь",
  "app": "приложение",
  "user": "пользователь",
  "click": "клик",
  "icon": "иконка",
  "task": "задача",
  "test": "тест",
  "speed": "скорость",
  "size": "размер"
};

const englishWords = Object.keys(vocabulary);
let currentWord = "";
let userInput = "";
let restartButton;
let scoreElement;
let levelElement;
let inputDisplay;
let rules;

let gamePaused = false;
let pausedAsteroidInterval = null;
let pausedAsteroidDelay = 0;
let pausedAsteroidCount = 0;
let pausedAsteroidN = 0;

function setup() {

  const gameArea = document.createElement('div');
  gameArea.id = 'game-area';
  document.body.appendChild(gameArea);

  scoreElement = document.createElement('div');
  scoreElement.id = 'score';
  gameArea.appendChild(scoreElement);

  levelElement = document.createElement('div');
  levelElement.id = 'level';
  gameArea.appendChild(levelElement);

  restartButton = document.createElement('button');
  restartButton.id = 'restart-button';
  restartButton.textContent = "Restart Game";
  restartButton.addEventListener('click', restartGame);
  gameArea.appendChild(restartButton);

  inputDisplay = document.createElement('div');
  inputDisplay.id = 'input-display';
  document.getElementById('game-area').appendChild(inputDisplay);

  rules = document.createElement('a');
  rules.href = '#';
  rules.textContent = 'Правила игры';
  rules.style.cursor = 'pointer';
  rules.onclick = function (e) {
    e.preventDefault();
    openRules();
  };
  document.body.appendChild(rules);
  document.getElementById('close-rules-btn').addEventListener('click', closeRules);
  startGame();

}
function openRules() {
  document.getElementById('rules').style.display = 'block';
  gameOnPause();
}

function closeRules() {
  document.getElementById('rules').style.display = 'none';
  resumeGame();
}
function openRules() {
  document.getElementById('rules').style.display = 'block';
  gameOnPause();
}

function closeRules() {
  document.getElementById('rules').style.display = 'none';
  resumeGame();
}

function gameOnPause() {
  if (gamePaused) return;

  gamePaused = true;

  if (asteroidInterval) {
    pausedAsteroidInterval = asteroidInterval;
    pausedAsteroidDelay = currentDelay;
    pausedAsteroidCount = currentCount;
    pausedAsteroidN = currentN;
    clearInterval(asteroidInterval);
    asteroidInterval = null;
  }

  if (gameLoopInterval) {
    clearInterval(gameLoopInterval);
    gameLoopInterval = null;
  }

  console.log('Game paused');
}

function resumeGame() {
  if (!gamePaused) return;

  gamePaused = false;

  if (pausedAsteroidN > 0) {
    printAsteroids(pausedAsteroidN, pausedAsteroidDelay, pausedAsteroidCount);
    pausedAsteroidInterval = null;
  }

  if (!gameLoopInterval) {
    gameLoopInterval = setInterval(gameLoop, fps);
  }

  console.log('Game resumed');
}
function startGame() {
  gameActive = true;
  score = 0;
  level = 1;
  updateUI();
  restartButton.style.display = 'none';
  field.forEach(asteroid => asteroid.remove());
  field.length = 0;
  printAsteroids(5, 2000);
  if (gameLoopInterval) clearInterval(gameLoopInterval);
  gameLoopInterval = setInterval(gameLoop, fps);
}

function updateUI() {
  scoreElement.textContent = `Score: ${score}`;
  levelElement.textContent = `Level: ${level}`;
  inputDisplay.textContent = userInput;
}

function createAsteroid() {
  currentWord = englishWords[Math.floor(Math.random() * englishWords.length)];
  const x = Math.random() * (500 - 100) + 50;
  const color = {
    levels: [
      Math.floor(Math.random() * 155 + 100),
      Math.floor(Math.random() * 155 + 100),
      Math.floor(Math.random() * 155 + 100)
    ]
  };
  const asteroid = new Asteroid(x, -50, currentWord, color);
  field.push(asteroid);
  updateUI();
}

let currentDelay = 0;
let currentCount = 0;
let currentN = 0;

function printAsteroids(n, delay, startCount = 0) {
  if (asteroidInterval) clearInterval(asteroidInterval);

  currentN = n;
  currentDelay = delay;
  currentCount = startCount;

  asteroidInterval = setInterval(() => {
    if (!gameActive || currentCount >= n) {
      clearInterval(asteroidInterval);
      if (gameActive && !gamePaused) {
        level++;
        updateUI();
        const newCount = n + 2;
        const newDelay = Math.max(delay - 200, 500);
        setTimeout(() => printAsteroids(newCount, newDelay), 1000);
      }
      return;
    }
    createAsteroid();
    currentCount++;
  }, delay);
}

function gameLoop() {
  if (!gameActive) return;

  if (!gamePaused) {
    for (const asteroid of [...field].reverse()) {
      if (!asteroid.update()) {
        asteroid.remove();
        const i = field.indexOf(asteroid);
        field.splice(i, 1);
        endGame();
        break;
      }
    }
  }
}

function keyPressed(e) {
  if (!gameActive) return;

  if (e.key.length === 1 && e.key.match(/[a-zа-я]/i)) {
    userInput += e.key.toLowerCase();
  }
  else if (e.key === 'Enter') {
    checkTranslation();
    userInput = "";
    updateUI();
  }

  else if (e.key === 'Backspace') {
    userInput = userInput.slice(0, -1);
  }

  updateUI();
}

function checkTranslation() {
  if (!userInput) return;

  const input = userInput.trim().toLowerCase();
  let found = false;

  for (let i = field.length - 1; i >= 0; i--) {
    const asteroid = field[i];
    const engWord = asteroid.element.textContent.trim().toLowerCase();
    const expected = vocabulary[engWord];

    if (expected && input === expected.trim().toLowerCase()) {
      asteroid.remove();
      field.splice(i, 1);
      countScore(engWord.length * 10);
      found = true;
    }
  }

  userInput = "";
  updateUI();

  if (!found) {
    console.log(`Неправильный перевод: ${input}`);
  }
}


function countScore(points) {
  score += points;
  updateUI();
}

function endGame() {
  gameActive = false;
  clearInterval(asteroidInterval);
  clearInterval(gameLoopInterval);
  restartButton.style.display = 'block';
}

function restartGame() {
  startGame();
}

setup();
document.addEventListener('keydown', keyPressed);
