import { useRef, useState } from 'react'
import Confetti from './Confetti'
import './Riddle1.css'

const RIDDLE = `Recuerdo visual con el principio de foca
y el final de moto.
¿Qué soy?`

const ANSWER = 'foto'
const LENGTH = ANSWER.length
const HINT = 'Se toma con una cámara y guarda recuerdos.'

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

export default function Riddle5({ onBack, onSolved, initialWord }) {
  const [letters, setLetters] = useState(() =>
    initialWord ? initialWord.toLowerCase().split('') : Array(LENGTH).fill('')
  )
  const [result, setResult] = useState(null) // 'correct' | 'wrong'
  const [showHint, setShowHint] = useState(false)
  const inputsRef = useRef([])

  const handleChange = (i, e) => {
    const char = e.target.value.slice(-1).toLowerCase()
    if (char && !/[a-záéíóúñü]/i.test(char)) return
    const next = [...letters]
    next[i] = char
    setLetters(next)
    setResult(null)
    if (char && i < LENGTH - 1) {
      inputsRef.current[i + 1]?.focus()
    }
  }

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !letters[i] && i > 0) {
      inputsRef.current[i - 1]?.focus()
    }
    if (e.key === 'Enter') {
      e.preventDefault()
      check()
    }
  }

  const check = () => {
    const guess = normalize(letters.join(''))
    if (guess === ANSWER) {
      setResult('correct')
      onSolved?.()
    } else {
      setResult('wrong')
    }
  }

  const filled = letters.every((l) => l !== '')

  return (
    <main className="riddle">
      <button className="riddle__back" onClick={onBack}>
        ← Volver
      </button>

      <div className="riddle__scroll">
        <h1>Críptico V</h1>
        <p className="riddle__text">{RIDDLE}</p>

        {!showHint ? (
          <button
            className="riddle__hint-btn"
            onClick={() => setShowHint(true)}
          >
            Mostrar pista
          </button>
        ) : (
          <p className="riddle__hint">Pista: {HINT}</p>
        )}

        {result === 'correct' ? (
          <div className="riddle__success">
            <Confetti />
            <p>¡Correcto! Abre el regalo envuelto en papel de navidad</p>
          </div>
        ) : (
          <form
            className="riddle__form"
            onSubmit={(e) => {
              e.preventDefault()
              check()
            }}
          >
            <div className="riddle__boxes">
              {letters.map((letter, i) => (
                <input
                  key={i}
                  ref={(el) => (inputsRef.current[i] = el)}
                  className="riddle__box"
                  type="text"
                  inputMode="text"
                  maxLength={1}
                  value={letter}
                  onChange={(e) => handleChange(i, e)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  autoFocus={i === 0}
                  autoComplete="off"
                />
              ))}
            </div>
            <button type="submit" disabled={!filled}>
              Verificar
            </button>
          </form>
        )}

        {result === 'wrong' && (
          <p className="riddle__error">Incorrecto, intenta de nuevo.</p>
        )}

        <button className="riddle__back-bottom" onClick={onBack}>
          ← Volver
        </button>
      </div>
    </main>
  )
}
