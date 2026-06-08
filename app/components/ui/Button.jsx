import React from 'react'
import { motion } from 'framer-motion'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2'

  const variants = {
    primary: 'bg-mocha-700 text-white hover:bg-mocha-800 hover:shadow-lg hover:shadow-mocha-700/30 focus:ring-mocha-500',
    secondary: 'border-2 border-mocha-700 text-mocha-700 hover:bg-mocha-700 hover:text-white focus:ring-mocha-500',
    ghost: 'text-mocha-700 hover:bg-mocha-100 focus:ring-mocha-500',
    white: 'bg-white text-mocha-800 hover:bg-beige-50 hover:shadow-lg focus:ring-beige-400',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default Button