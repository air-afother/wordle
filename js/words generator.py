# Funzione per leggere i file e restituire le parole in una lista
def read_words_from_file(file_path):
    with open(file_path, 'r') as file:
        # Legge tutte le righe e rimuove eventuali spazi vuoti o linee vuote
        words = [line.strip() for line in file.readlines() if line.strip()]
    return words

# Funzione per generare il file words.js
def generate_words_js():
    # Leggi i due file
    answers_file = 'wordle-answers-1offallowed.txt'
    guesses_file = 'guesses.txt'

    answers = read_words_from_file(answers_file)
    guesses = read_words_from_file(guesses_file)

    # Crea il contenuto per il file words.js
    js_content = f"""
// words.js - Contiene le parole per il gioco Wordle
const wordsList = {str(answers)};
const guessesList = {str(guesses)};
"""

    # Scrivi il contenuto nel file words.js
    with open('words.js', 'w') as js_file:
        js_file.write(js_content)
    
    print("File words.js generato con successo!")

# Esegui lo script per generare il file words.js
generate_words_js()
