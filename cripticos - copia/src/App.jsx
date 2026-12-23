import { useEffect, useRef, useState } from 'react'
import fondo from './assets/castillo-fondo.png'
import Riddle1 from './Riddle1'
import Riddle2 from './Riddle2'
import Riddle3 from './Riddle3'
import Riddle4 from './Riddle4'
import Riddle5 from './Riddle5'
import MusicPlayer from './MusicPlayer'
import Embers from './Embers'
import './App.css'

const GIFTS = [1, 2, 3, 4, 5]
const CARD_WORDS = { 1: 'ARTE', 2: 'ROPA', 3: 'NAVE', 4: 'TELA', 5: 'FOTO' }

function App() {
  const [loading, setLoading] = useState(null)
  const [opened, setOpened] = useState(null)
  const [activeRiddle, setActiveRiddle] = useState(null)
  const [solved, setSolved] = useState([])
  const [booting, setBooting] = useState(true)
  const redirectedRef = useRef(false)

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 2000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (
      solved.length === 5 &&
      activeRiddle !== null &&
      !redirectedRef.current
    ) {
      redirectedRef.current = true
      const t = setTimeout(() => setActiveRiddle(null), 2000)
      return () => clearTimeout(t)
    }
  }, [solved, activeRiddle])

  const markSolved = (n) =>
    setSolved((s) => (s.includes(n) ? s : [...s, n]))

  const handleClick = (n) => {
    if (loading !== null || opened === n) return
    setLoading(n)
    setTimeout(() => {
      setLoading(null)
      if (n === 1) {
        setActiveRiddle(1)
      } else if (n === 2) {
        setActiveRiddle(2)
      } else if (n === 3) {
        setActiveRiddle(3)
      } else if (n === 4) {
        setActiveRiddle(4)
      } else if (n === 5) {
        setActiveRiddle(5)
      } else {
        setOpened(n)
      }
    }, 1200)
  }

  return (
    <>
      <div
        className="app__bg"
        style={{ backgroundImage: `url(${fondo})` }}
      />
      <Embers />
      {booting && (
        <div className="boot">
          <div className="boot__emblem">🛡️</div>
          <h1 className="boot__title">Cripticos del Reino</h1>
          <div className="boot__loader">
            <span className="boot__loader-bar" />
          </div>
          <p className="boot__text">Invocando el reino...</p>
        </div>
      )}
      {activeRiddle === 1 ? (
        <Riddle1
          onBack={() => setActiveRiddle(null)}
          onSolved={() => markSolved(1)}
          initialWord={solved.includes(1) ? CARD_WORDS[1] : null}
        />
      ) : activeRiddle === 2 ? (
        <Riddle2
          onBack={() => setActiveRiddle(null)}
          onSolved={() => markSolved(2)}
          initialWord={solved.includes(2) ? CARD_WORDS[2] : null}
        />
      ) : activeRiddle === 3 ? (
        <Riddle3
          onBack={() => setActiveRiddle(null)}
          onSolved={() => markSolved(3)}
          initialWord={solved.includes(3) ? CARD_WORDS[3] : null}
        />
      ) : activeRiddle === 4 ? (
        <Riddle4
          onBack={() => setActiveRiddle(null)}
          onSolved={() => markSolved(4)}
          initialWord={solved.includes(4) ? CARD_WORDS[4] : null}
        />
      ) : activeRiddle === 5 ? (
        <Riddle5
          onBack={() => setActiveRiddle(null)}
          onSolved={() => markSolved(5)}
          initialWord={solved.includes(5) ? CARD_WORDS[5] : null}
        />
      ) : (
        <main className="app">
          <h1>Regalos del Reino</h1>
          <p>Resuelve los cinco cripticos para abrir cada regalo</p>
          <div className="cards">
            {GIFTS.map((n) => (
              <button
                key={n}
                className={`card ${solved.includes(n) ? 'card--solved' : ''} ${opened === n ? 'card--opened' : ''}`}
                onClick={() => handleClick(n)}
                disabled={loading !== null}
              >
                {loading === n ? (
                  <span className="card__loading">
                    <span className="card__loader">
                      <span className="card__loader-bar" />
                    </span>
                    Forjando...
                  </span>
                ) : solved.includes(n) ? (
                  <span className="card__word">{CARD_WORDS[n]}</span>
                ) : opened === n ? (
                  <span className="card__riddle">Críptico #{n}</span>
                ) : (
                  <span className="card__number">{n}</span>
                )}
              </button>
            ))}
            {solved.length === 5 && (
              <div className="card card--party">
                <span className="card__party-icon">🎄</span>
                <span className="card__party-text">
                  Feliz Navidad
                  <br />y Feliz Cumpleaños
                </span>
                <span className="card__party-icon">🎂</span>
              </div>
            )}
          </div>
        </main>
      )}
      <MusicPlayer />
      {activeRiddle === null && (
        <div className="top-left">Para Mariano</div>
      )}
    </>
  )
}

export default App
