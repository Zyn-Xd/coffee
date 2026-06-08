import React from 'react'
import { motion } from 'framer-motion'

const SectionTitle = ({ 
  subtitle, 
  title, 
  description, 
  align = 'center',
  className = '' 
}) => {
  const alignClass = {
    center: 'text-center',
    left: 'text-left',
    right: 'text-right',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.7 }}
      className={`${alignClass[align]} ${className}`}
    >
      {subtitle && (
        <span className="inline-block px-4 py-1.5 bg-mocha-100 text-mocha-700 text-sm font-medium tracking-wider uppercase rounded-full mb-4">
          {subtitle}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-5xl font-bold text-mocha-900 mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-mocha-500 text-lg max-w-md mx-auto">
          {description}
        </p>
      )}
    </motion.div>
  )
}

export default SectionTitle