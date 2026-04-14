'use strict';

//  Selecting elements
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');
const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const btnRestart = document.querySelector('.btn--restart');

let score, currentScore, activePlayer, playing;
let highscoreNumber = [0, 0];

const restart = function () {
  highscoreNumber = [0, 0];
  activePlayer = 1;

  document.querySelector('.player--0 .highscoreNumber').textContent = 0;
  document.querySelector('.player--1 .highscoreNumber').textContent = 0;

  // Namen zurücksetzen
  document.querySelectorAll('.name').forEach(el => {
    el.textContent = el.dataset.placeholder;
  });

  init();
};

const init = function () {
  // Starting conditions
  score = [0, 0];
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  playing = true;

  // UI zurücksetzen
  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;
  document.querySelectorAll('.highscoreText, player--active').forEach(el => {
    el.style.color = 'black';
    document.querySelectorAll('.highscore, .player--active').forEach(el => {
      el.classList.remove('highscoreWin');
    });
    btnNew.classList.remove('visible');
  });

  // Klassen zurücksetzen
  diceEl.classList.add('hidden');
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');

  // Verlierer bekommt active Klasse
  player0El.classList.toggle('player--active', activePlayer === 0);
  player1El.classList.toggle('player--active', activePlayer === 1);
};
init();

const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

// Rolling dice functionality
btnRoll.addEventListener('click', function () {
  if (playing) {
    // 1. Generating a random dice roll
    const dice = Math.trunc(Math.random() * 6) + 1;

    // 2. Display dice
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;

    // 3. Check for rolled 1
    if (dice !== 1) {
      // Add dice to current score
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      // switch to next player
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    // 1. Add current score to active player's score
    score[activePlayer] += currentScore;
    // score[1] = score[1] + currentScore
    document.getElementById(`score--${activePlayer}`).textContent =
      score[activePlayer];
    // 2. Check if player's score is >= 100
    if (score[activePlayer] >= 100) {
      // Finish the game
      playing = false;
      diceEl.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
      document
        .querySelectorAll('.highscoreText, player--active')
        .forEach(el => {
          el.style.color = 'white';
        });
      document
        .querySelector(`.player--${activePlayer} .highscore`)
        .classList.add('highscoreWin');

      //Add point to highscoreNumber
      highscoreNumber[activePlayer]++;
      document.querySelector(
        `.player--${activePlayer} .highscoreNumber`,
      ).textContent = highscoreNumber[activePlayer];

      //Button new round visible
      btnNew.classList.add('visible');
    } else {
      switchPlayer();
    }
  }
  // Switch to the next player
});

btnNew.addEventListener('click', init);
btnRestart.addEventListener('click', restart);

document.querySelectorAll('.name').forEach(el => {
  // Beim Reinklicken → Text verschwindet
  el.addEventListener('focus', function () {
    if (this.textContent.trim() === this.dataset.placeholder) {
      this.textContent = '';
    }
  });

  // Beim Rausklicken → falls leer, Placeholder wieder anzeigen
  el.addEventListener('blur', function () {
    if (this.textContent.trim() === '') {
      this.textContent = this.dataset.placeholder;
    }
  });
});
