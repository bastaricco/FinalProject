const words = [
  "apple",
  "bridge",
  "candle",
  "garden",
  "island",
  "jacket",
  "lantern",
  "mountain",
  "puzzle",
  "rainbow",
  "theater",
  "volcano",
];
const alphabet = "abcdefghijklmnopqrstuvwxyz";
const maxMistakes = 6;

const wordElement = document.querySelector("#word");
const keyboardElement = document.querySelector("#keyboard");
const messageElement = document.querySelector("#message");
const drawingTitleElement = document.querySelector("#drawing-title");
const mistakesCountElement = document.querySelector("#mistakes-count");
const newGameButton = document.querySelector("#new-game");
const parts = [...document.querySelectorAll(".part")];

let answer;
let guessedLetters;
let mistakes;
let gameOver;

function render() {
  wordElement.replaceChildren();
  for (const letter of answer) {
    const slot = document.createElement("span");
    slot.className = "letter-slot";
    slot.textContent = guessedLetters.has(letter) || gameOver ? letter : "";
    slot.setAttribute("aria-label", guessedLetters.has(letter) || gameOver ? letter : "blank");
    wordElement.append(slot);
  }

  for (const button of keyboardElement.children) {
    const isGuessed = guessedLetters.has(button.dataset.letter);
    button.disabled = isGuessed || gameOver;
    button.classList.toggle("correct", isGuessed && answer.includes(button.dataset.letter));
    button.classList.toggle("incorrect", isGuessed && !answer.includes(button.dataset.letter));
  }

  mistakesCountElement.textContent = String(mistakes);
  drawingTitleElement.textContent = `Hangman drawing showing ${mistakes} wrong guesses`;
  parts.forEach((part) => {
    part.classList.toggle("visible", Number(part.dataset.mistake) <= mistakes);
  });
}

function guess(letter) {
  if (gameOver || guessedLetters.has(letter)) return;

  guessedLetters.add(letter);
  if (!answer.includes(letter)) mistakes += 1;

  const won = [...answer].every((character) => guessedLetters.has(character));
  if (won) {
    gameOver = true;
    messageElement.textContent = "You got it! Great guessing.";
    messageElement.className = "message win";
  } else if (mistakes === maxMistakes) {
    gameOver = true;
    messageElement.textContent = `Game over — the word was ${answer.toUpperCase()}.`;
    messageElement.className = "message loss";
  } else {
    messageElement.textContent = mistakes === 0
      ? "Choose a letter to get started."
      : `${maxMistakes - mistakes} ${maxMistakes - mistakes === 1 ? "mistake" : "mistakes"} remaining.`;
  }

  render();
}

function startGame() {
  const availableWords = words.filter((word) => word !== answer);
  answer = availableWords[Math.floor(Math.random() * availableWords.length)];
  guessedLetters = new Set();
  mistakes = 0;
  gameOver = false;
  messageElement.textContent = "Choose a letter to get started.";
  messageElement.className = "message";
  render();
}

for (const letter of alphabet) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = letter.toUpperCase();
  button.dataset.letter = letter;
  button.setAttribute("aria-label", `Guess ${letter}`);
  button.addEventListener("click", () => guess(letter));
  keyboardElement.append(button);
}

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.key.length !== 1) return;
  const letter = event.key.toLowerCase();
  if (alphabet.includes(letter)) guess(letter);
});

newGameButton.addEventListener("click", startGame);
startGame();
