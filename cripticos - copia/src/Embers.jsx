import { useMemo } from 'react'
import './Embers.css'

export default function Embers({ count = 18 }) {
  const embers = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        size: 3 + Math.random() * 5,
        delay: Math.random() * 6,
        duration: 5 + Math.random() * 6,
        drift: (Math.random() - 0.5) * 80,
        color: i % 3 === 0 ? '#ff9d45' : i % 3 === 1 ? '#d4a24c' : '#f4e4bc',
      })),
    [count]
  )

  return (
    <div className="embers" aria-hidden="true">
      {embers.map((e, i) => (
        <span
          key={i}
          style={{
            left: `${e.left}%`,
            width: e.size,
            height: e.size,
            background: e.color,
            animationDelay: `${e.delay}s`,
            animationDuration: `${e.duration}s`,
            '--drift': `${e.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
