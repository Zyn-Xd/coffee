import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Calendar, Clock } from 'lucide-react'

const blogs = [
  {
    id: 1,
    title: 'The Art of Coffee Connoisseurship',
    excerpt: 'Discover the subtle nuances that distinguish a good cup of coffee from an extraordinary one. From bean selection to brewing techniques, we explore what makes coffee truly special.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    date: 'Dec 15, 2024',
    readTime: '5 min read',
    category: 'Culture',
  },
  {
    id: 2,
    title: 'Brewing Perfection at Home',
    excerpt: 'Learn the secrets of professional baristas and bring café-quality coffee into your kitchen. Tips, tricks, and equipment recommendations for the home enthusiast.',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80',
    date: 'Dec 12, 2024',
    readTime: '7 min read',
    category: 'Guide',
  },
  {
    id: 3,
    title: 'Sustainable Coffee Farming',
    excerpt: 'Explore how ethical sourcing and sustainable practices are shaping the future of coffee production. Meet the farmers who are changing the industry one bean at a time.',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80',
    date: 'Dec 10, 2024',
    readTime: '6 min read',
    category: 'Sustainability',
  },
]

const BlogSection = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="blog" ref={sectionRef} className="relative py-24 bg-cream overflow-hidden">
      {/* Wave Top */}
      <div className="absolute top-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40L48 35C96 30 192 20 288 25C384 30 480 50 576 55C672 60 768 50 864 45C960 40 1056 40 1152 45C1248 50 1344 60 1392 65L1440 70V0H1392C1344 0 1248 0 1152 0C1056 0 960 0 864 0C768 0 672 0 576 0C480 0 384 0 288 0C192 0 96 0 48 0H0V40Z"
            fill="#FAF3EB"
          />
        </svg>
      </div>

      <div className="section-padding relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-mocha-100 text-mocha-700 text-sm font-medium tracking-wider uppercase rounded-full mb-4">
            Stories & Insights
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-mocha-900 mb-4">
            Latest Blogs
          </h2>
          <p className="text-mocha-500 text-lg max-w-md mx-auto">
            Explore The Recent Most Bought Shakes This Week
          </p>
        </motion.div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {blogs.map((blog, index) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-mocha-900/5 hover:shadow-2xl hover:shadow-mocha-900/10 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-mocha-800 text-xs font-semibold rounded-full">
                      {blog.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-mocha-400 text-xs mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {blog.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {blog.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-mocha-900 mb-3 group-hover:text-mocha-700 transition-colors line-clamp-2">
                    {blog.title}
                  </h3>

                  <p className="text-mocha-500 text-sm leading-relaxed mb-5 line-clamp-3">
                    {blog.excerpt}
                  </p>

                  <motion.button
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center gap-2 text-mocha-700 font-semibold text-sm group/btn"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BlogSection