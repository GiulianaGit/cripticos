import { useEffect, useRef, useState } from 'react'
import gameOfThrones from './assets/Game of Thrones.mp3'
import ambient from './assets/cripticos_medieval_ambient.wav'
import misteriosa from './assets/cripticos_medieval_misteriosa_alegre.wav'
import './MusicPlayer.css'

const TRACKS = [
  { src: ambient, name: 'Ambient Medieval' },
  { src: gameOfThrones, name: 'Game of Thrones' },
  { src: misteriosa, name: 'Misteriosa Alegre' },
]

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [trackIndex, setTrackIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    audio.src = TRACKS[trackIndex].src
    audio.loop = true
    audio.volume = 0.5
    audio.play().then(
      () => setPlaying(true),
      () => setPlaying(false)
    )
  }, [trackIndex])

  const togglePlay = () => {
    const audio = audioRef.current
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().then(() => setPlaying(true))
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    audio.muted = !muted
    setMuted(!muted)
  }

  const nextTrack = () => {
    setTrackIndex((i) => (i + 1) % TRACKS.length)
  }

  return (
    <div className="music">
      <audio ref={audioRef} />
      <span className="music__track">{TRACKS[trackIndex].name}</span>
      <button onClick={togglePlay} title={playing ? 'Pausar' : 'Reproducir'}>
        {playing ? '⏸' : '▶'}
      </button>
      <button onClick={nextTrack} title="Siguiente canción">
        ⏭
      </button>
      <button onClick={toggleMute} title={muted ? 'Activar sonido' : 'Silenciar'}>
        {muted ? '🔇' : '🔊'}
      </button>
    </div>
  )
}
