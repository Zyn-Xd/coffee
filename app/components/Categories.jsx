import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    id: 1,
    name: 'Coffee Mocha',
    description: 'Rich chocolate meets bold espresso',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80',
    color: 'from-mocha-900/80 to-mocha-800/60',
  },
  {
    id: 2,
    name: 'Espresso Americano',
    description: 'Bold, pure, and perfectly balanced',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80',
    color: 'from-mocha-900/80 to-mocha-800/60',
  },
  {
    id: 3,
    name: 'Cappuccino',
    description: 'Velvety foam over rich espresso',
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=600&q=80',
    color: 'from-mocha-900/80 to-mocha-800/60',
  },
]

const Categories = () => {
  return (
    <section id="categories" className="relative py-24 bg-cream">
      <div className="section-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-mocha-100 text-mocha-700 text-sm font-medium tracking-wider uppercase rounded-full mb-4">
            Our Selection
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-mocha-900 mb-4">
            Top Categories
          </h2>
          <p className="text-mocha-500 text-lg max-w-md mx-auto">
            Explore The Recent Most Bought Drinks This Week
          </p>
        </motion.div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative"
            >
              <div className="relative h-[420px] rounded-3xl overflow-hidden cursor-pointer">
                {/* Background Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${category.color} transition-opacity duration-500`} />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      {category.name}
                    </h3>
                    <p className="text-beige-200/80 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
                      {category.description}
                    </p>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium rounded-full hover:bg-white/30 transition-all duration-300"
                    >
                      View More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </motion.div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 rounded-3xl transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories