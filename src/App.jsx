import { useState } from "react"
import languages from "./languages"
import { clsx } from "clsx"
import { getRandomWord } from "./RandomWord"
import ReactConfetti from "react-confetti"
import "./App.css"

export default function App() {

  const [currentWord, setCurrentWord] = useState(() => getRandomWord())

  const [guessLetters, setGuessLetters] = useState([])

  const wrongGuessCount = guessLetters.filter(letter => !currentWord.includes(letter)).length
  const isGameWon = currentWord.split("").every(letter => guessLetters.includes(letter))
  const isGameLost = wrongGuessCount >= languages.length - 1
  const isGameOver = isGameWon || isGameLost

  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  function addGuessLetter(letter) {
    setGuessLetters(prevLetter => 
      prevLetter.includes(letter) ? 
      prevLetter : 
      [...prevLetter, letter]
    )
  }

  function startNewGame() {
    setCurrentWord(getRandomWord())
    setGuessLetters([])
  }

  const languageElements = languages.map((lang, index) => {
    const isLanguageLost = index < wrongGuessCount
    const styles = {
      backgroundcolor: lang.backgroundColor,
      color: lang.color
    }
    const className = clsx("chip", isLanguageLost && "loss")
    return (
      <span 
      className= {className} 
      style={styles} 
      key={lang.name}
      >
        {lang.name}
      </span>
    )
  })

  const letterElements = currentWord.split("").map((letter, index) => {
    const shouldRevealLetter = isGameLost || guessLetters.includes(letter)
    const letterClassName = clsx(
      isGameLost && !guessLetters.includes(letter) && "missed-letter"
    )
    return (
    <span key={index} className={letterClassName}>{shouldRevealLetter ? letter.toUpperCase() : ""}</span>
  )
})

  const keyboardElements = alphabet.split("").map(letter =>  {
    const isGuessd = guessLetters.includes(letter)
    const isCorrect = isGuessd && currentWord.includes(letter)
    const isWrong = isGuessd && !currentWord.includes(letter)
    const className = clsx({
      correct: isCorrect,
      wrong: isWrong
    })

      return (
      <button 
      className={className} 
      key={letter} 
      disabled={isGameOver}
      aria-disabled={guessLetters.includes(letter)}
      aria-label={`Letter ${letter}`}
      onClick={() => addGuessLetter(letter)}>
      {letter.toUpperCase()}
    </button>
    )
  })

  const gameStatusClass = clsx("game-status", {
    won: isGameWon,
    lost: isGameLost
  })

  return (
  <main>
    {
      isGameWon && 
      <ReactConfetti 
      recycle={false}
      numberOfPieces={1000}
      />
    }
    <header>
      <h1>Assembly: Endgame</h1>
      <p>Guess the word within 8 attempts to keep the programming world safe from Assembly!</p>
    </header>
    <section 
      aria-live="polite"
      role="status"
      className={gameStatusClass}>
      {isGameOver ? (
        isGameWon ? (
          <>
            <h1>You win!!</h1>
            <p>well done</p>
          </>
        ) : (
          <>
            <h2>Game Over!</h2>
            <p>You lose! Better start learning Assebly</p>
          </>
        ) 
      ) : (
              null
          )   
      }
    </section>
    <section className="language-chips">
      {languageElements}
    </section>
    <section className="word">
      {letterElements}
    </section>
    <section className="keyboard">
      {keyboardElements}
    </section>
    {isGameOver && 
    <button 
    className="new-game" 
    onClick={startNewGame}
    >New Game</button>}
  </main>)
}