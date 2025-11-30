document.addEventListener("DOMContentLoaded", () => {
  // Crea le caselle della griglia del gioco
  createSquares();

  // Inizializza la parola segreta
  let word = getNewWord();  // Assicurati che venga chiamata prima di utilizzarla

  let guessedWords = [[]];  // Array per le parole indovinate
  let availableSpace = 1;    // Indica la posizione disponibile sulla griglia
  let guessedWordCount = 0;  // Contatore delle parole indovinate

  const keys = document.querySelectorAll(".keyboard-row button"); // Seleziona i tasti della tastiera

  // Funzione per ottenere una parola casuale dalla lista di parole possibili per la parola segreta
  function getNewWord() {
    return wordsList[Math.floor(Math.random() * wordsList.length)];  // Seleziona una parola casuale dalla lista
  }

  // Funzione per ottenere la parola attualmente indovinata
  function getCurrentWordArr() {
    const numberOfGuessedWords = guessedWords.length;
    return guessedWords[numberOfGuessedWords - 1];
  }

  // Funzione per aggiornare la parola indovinata
  function updateGuessedWords(letter) {
    const currentWordArr = getCurrentWordArr();
    if (currentWordArr && currentWordArr.length < 5) {
      currentWordArr.push(letter);

      const availableSpaceEl = document.getElementById(String(availableSpace));

      availableSpace = availableSpace + 1;
      availableSpaceEl.textContent = letter;
    }
  }

  // Funzione per determinare il colore di ogni casella in base alla correttezza
  function getTileColor(letter, index) {
    const isCorrectLetter = word.includes(letter);

    if (!isCorrectLetter) {
      return "rgb(58, 58, 60)";
    }

    const letterInThatPosition = word.charAt(index);
    const isCorrectPosition = letter === letterInThatPosition;

    if (isCorrectPosition) {
      return "rgb(83, 141, 78)";
    }

    return "rgb(181, 159, 59)";
  }

  // Funzione per inviare la parola indovinata
  function handleSubmitWord() {
    const currentWordArr = getCurrentWordArr();
    if (currentWordArr.length !== 5) {
      window.alert("Word must be 5 letters");
      return;
    }

    const currentWord = currentWordArr.join("");  // Unisce le lettere in una parola

    // Simula la validazione della parola senza chiamare l'API
    const isValidWord = guessesList.includes(currentWord);  // Verifica se il guess è valido

    if (!isValidWord) {
      window.alert("Word is not recognised!");  // Avvisa se la parola non è valida
      return;
    }

    const firstLetterId = guessedWordCount * 5 + 1;
    const interval = 200;
    currentWordArr.forEach((letter, index) => {
      setTimeout(() => {
        const tileColor = getTileColor(letter, index);

        const letterId = firstLetterId + index;
        const letterEl = document.getElementById(letterId);
        letterEl.classList.add("animate__flipInX");
        letterEl.style = `background-color:${tileColor};border-color:${tileColor}`;
      }, interval * index);
    });

    guessedWordCount += 1;

    if (currentWord === word) {
      window.alert("Congratulations!");  // Avvisa che l'utente ha indovinato la parola
    }

    if (guessedWords.length === 6) {
      window.alert(`Sorry, you have no more guesses! The word is ${word}.`);  // Avviso quando finisce il numero di tentativi
    }

    guessedWords.push([]);  // Aggiunge una nuova riga di parole indovinate
  }

  // Funzione per creare la griglia di gioco
  function createSquares() {
    const gameBoard = document.getElementById("board");

    for (let index = 0; index < 30; index++) {
      let square = document.createElement("div");
      square.classList.add("square");
      square.classList.add("animate__animated");
      square.setAttribute("id", index + 1);
      gameBoard.appendChild(square);
    }
  }

  // Funzione per gestire la cancellazione di una lettera
  function handleDeleteLetter() {
    const currentWordArr = getCurrentWordArr();

    // Non permettere la cancellazione se la parola in costruzione è vuota
    if (currentWordArr.length === 0) {
      return;  // Non fare nulla se la parola è vuota
    }

    const removedLetter = currentWordArr.pop();
    guessedWords[guessedWords.length - 1] = currentWordArr;

    const lastLetterEl = document.getElementById(String(availableSpace - 1));
    lastLetterEl.textContent = "";
    availableSpace = availableSpace - 1;
  }

  // Aggiungi l'evento per ogni tasto della tastiera
  for (let i = 0; i < keys.length; i++) {
    keys[i].onclick = ({ target }) => {
      const letter = target.getAttribute("data-key");
      console.log("Tasto cliccato:", letter);  // Debug: per vedere se il click viene registrato
    
      if (letter === "enter") {
        handleSubmitWord();
        return;
      }
    
      if (letter === "del") {
        handleDeleteLetter();
        return;
      }
    
      updateGuessedWords(letter);
    };
  }
});
