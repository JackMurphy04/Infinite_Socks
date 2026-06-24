import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import './App.css'

const sockOptions = [
  {
    id: 'midnight-black',
    name: 'Midnight Black',
    accent: '#1f2937',
    description: 'A bold neutral that works with every fit.',
  },
  {
    id: 'sunrise-coral',
    name: 'Sunrise Coral',
    accent: '#fb7185',
    description: 'A warm pop of colour for everyday comfort.',
  },
]

function App() {
  const [selectedOption, setSelectedOption] = useState(sockOptions[0].id)

  const activeOption = useMemo(
    () => sockOptions.find((option) => option.id === selectedOption) ?? sockOptions[0],
    [selectedOption],
  )

  return (
    <main className="landing-page">
      <motion.section
        className="hero"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <motion.div
          className="sock"
          aria-hidden="true"
          animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          🧦
        </motion.div>
        <p className="eyebrow">Infinite Socks</p>
        <h1>One perfect pair. Two colour choices.</h1>
        <p className="hero-copy">
          Soft, breathable socks designed for all-day comfort. Pick your colour and step into your new go-to pair.
        </p>
      </motion.section>

      <section className="options" aria-label="Sock colour options">
        {sockOptions.map((option, index) => {
          const isActive = option.id === activeOption.id

          return (
            <motion.button
              key={option.id}
              type="button"
              className={`option-card${isActive ? ' active' : ''}`}
              onClick={() => setSelectedOption(option.id)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12 + 0.2, duration: 0.45 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="swatch" style={{ backgroundColor: option.accent }} aria-hidden="true" />
              <strong>{option.name}</strong>
              <span>{option.description}</span>
            </motion.button>
          )
        })}
      </section>

      <motion.p
        className="selection"
        key={activeOption.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        Selected colour: <strong>{activeOption.name}</strong>
      </motion.p>
    </main>
  )
}

export default App
