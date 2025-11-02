import words from "./words";

export function getRandomWord() {
  const index = Math.floor(Math.random() * words.length)
    return words[index]
}

