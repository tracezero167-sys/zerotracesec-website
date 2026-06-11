import { useEffect, useState } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

interface AnimatedCounterProps {
  value: number
  suffix?: string
  label: string
}

export default function AnimatedCounter({ value, suffix = '', label }: AnimatedCounterProps) {
  const { ref, isInView } = useInView(0.3)
  const spring = useSpring(0, { duration: 2000, bounce: 0 })
  const display = useTransform(spring, (v) => Math.floor(v).toLocaleString())
  const [displayValue, setDisplayValue] = useState('0')

  useEffect(() => {
    if (isInView) {
      spring.set(value)
    }
  }, [isInView, spring, value])

  useEffect(() => {
    const unsubscribe = display.on('change', (v) => setDisplayValue(v))
    return unsubscribe
  }, [display])

  return (
    <div ref={ref} className="text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-2 font-mono text-4xl font-bold text-accent-primary md:text-5xl lg:text-6xl"
      >
        {displayValue}
        {suffix}
      </motion.div>
      <p className="text-sm font-medium tracking-wide text-text-muted uppercase">
        {label}
      </p>
    </div>
  )
}
