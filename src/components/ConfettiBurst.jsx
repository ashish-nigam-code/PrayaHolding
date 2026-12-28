import { useMemo } from 'react'
import { motion } from 'framer-motion'

const COLORS = ['#7B4DEB', '#D8A848', '#19A3BE', '#C0D830', '#F1EEF9']

// Small self-contained burst for the inquiry confirmation. Kept in-house
// rather than pulling in a confetti package for one 1.4s moment.
export default function ConfettiBurst({ pieces = 36 }) {
  const shards = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 320,
        y: -(80 + Math.random() * 200),
        rotate: (Math.random() - 0.5) * 540,
        delay: Math.random() * 0.18,
        size: 4 + Math.random() * 5,
        color: COLORS[i % COLORS.length],
      })),
    [pieces]
  )

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-10 z-10 h-0">
      {shards.map((shard) => (
        <motion.span
          key={shard.id}
          className="absolute left-1/2 top-0 block rounded-[1px]"
          style={{ width: shard.size, height: shard.size * 1.8, backgroundColor: shard.color }}
          initial={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
          animate={{
            opacity: [1, 1, 0],
            x: shard.x,
            y: [0, shard.y, shard.y + 240],
            rotate: shard.rotate,
          }}
          transition={{ duration: 1.4, delay: shard.delay, ease: [0.2, 0.7, 0.4, 1] }}
        />
      ))}
    </div>
  )
}
