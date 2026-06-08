import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Mocha Shake",
    price: 20.0,
    likes: 30,
    image:
      "https://images.unsplash.com/photo-1555411093-bb3d84291e2e?w=400&h=300&fit=crop",
    color: "bg-emerald-50",
    accent: "text-emerald-700",
    bgAccent: "bg-emerald-100",
  },
  {
    id: 2,
    name: "Lavender Shake",
    price: 20.0,
    likes: 30,
    image:
      "https://images.unsplash.com/photo-1643470758221-45463a3d210a?w=400&h=300&fit=crop",
    color: "bg-purple-50",
    accent: "text-purple-700",
    bgAccent: "bg-purple-100",
  },
  {
    id: 3,
    name: "Caramel Shake",
    price: 20.0,
    likes: 30,
    image:
      "https://images.unsplash.com/photo-1684151093347-2304cda70839?w=400&h=300&fit=crop",
    color: "bg-amber-50",
    accent: "text-amber-700",
    bgAccent: "bg-amber-100",
  },
  {
    id: 4,
    name: "Vanilla Bean",
    price: 18.0,
    likes: 24,
    image:
      "https://images.unsplash.com/photo-1734747643067-6d4e0f705a00?w=400&h=300&fit=crop",
    color: "bg-stone-50",
    accent: "text-stone-700",
    bgAccent: "bg-stone-100",
  },
  {
    id: 5,
    name: "Strawberry Blend",
    price: 19.0,
    likes: 28,
    image:
      "https://images.unsplash.com/photo-1686638745403-d21193f16b2f?w=400&h=300&fit=crop",
    color: "bg-pink-50",
    accent: "text-pink-700",
    bgAccent: "bg-pink-100",
  },
  {
    id: 6,
    name: "Oreo Dream",
    price: 21.0,
    likes: 35,
    image:
      "https://images.unsplash.com/photo-1599937577325-e38f27f010db?w=400&h=300&fit=crop",
    color: "bg-gray-50",
    accent: "text-gray-700",
    bgAccent: "bg-gray-100",
  },
  {
    id: 7,
    name: "Mint Chocolate",
    price: 19.5,
    likes: 26,
    image:
      "https://images.unsplash.com/photo-1551782450-40537687757d?w=400&h=300&fit=crop",
    color: "bg-cyan-50",
    accent: "text-cyan-700",
    bgAccent: "bg-cyan-100",
  },
  {
    id: 8,
    name: "Banana Split",
    price: 22.0,
    likes: 32,
    image:
      "https://images.unsplash.com/photo-1712056407284-c1eda76e7bcd?w=400&h=300&fit=crop",
    color: "bg-yellow-50",
    accent: "text-yellow-700",
    bgAccent: "bg-yellow-100",
  },
];

const MilkShakes = () => {
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="milkshakes"
      ref={sectionRef}
      className="relative py-24 bg-cream overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-beige-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-mocha-100/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="section-padding relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-mocha-100 text-mocha-700 text-sm font-medium tracking-wider uppercase rounded-full mb-4">
            Refreshing
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-mocha-900 mb-4">
            Top Milk Shakes
          </h2>
          <p className="text-mocha-500 text-lg max-w-md mx-auto">
            Explore The Recent Most Bought Shakes This Week
          </p>
        </motion.div>

        {/* Navigation Arrows */}
        <div className="flex justify-end gap-3 mb-8 max-w-7xl mx-auto">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scroll("left")}
            className="p-3 rounded-full bg-white shadow-lg shadow-mocha-900/5 hover:shadow-xl hover:bg-mocha-50 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5 text-mocha-700" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scroll("right")}
            className="p-3 rounded-full bg-white shadow-lg shadow-mocha-900/5 hover:shadow-xl hover:bg-mocha-50 transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5 text-mocha-700" />
          </motion.button>
        </div>

        {/* Products Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 max-w-7xl mx-auto snap-x snap-mandatory"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex-shrink-0 w-[280px] snap-start"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl p-5 shadow-lg shadow-mocha-900/5 hover:shadow-2xl hover:shadow-mocha-900/10 transition-shadow duration-500"
              >
                {/* Likes Badge */}
                <div className="flex justify-between items-start mb-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 ${product.bgAccent} rounded-full`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${product.accent} fill-current`}
                    />
                    <span className={`text-xs font-semibold ${product.accent}`}>
                      {product.likes} likes
                    </span>
                  </motion.div>
                </div>

                {/* Product Image */}
                <div
                  className={`relative h-48 ${product.color} rounded-2xl mb-5 flex items-center justify-center overflow-hidden`}
                >
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover drop-shadow-lg"
                    loading="lazy"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.4 }}
                  />
                  {/* Decorative circle */}
                  <div
                    className={`absolute -bottom-8 -right-8 w-24 h-24 ${product.bgAccent} rounded-full opacity-50`}
                  />
                </div>

                {/* Product Info */}
                <h3 className="font-display text-xl font-bold text-mocha-900 mb-1">
                  {product.name}
                </h3>
                <p className="text-mocha-400 text-sm mb-4">
                  Premium handcrafted shake
                </p>

                {/* Price & Buy */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-mocha-800">
                    ${product.price.toFixed(2)}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-mocha-700 text-white text-sm font-semibold rounded-full hover:bg-mocha-800 transition-colors shadow-lg shadow-mocha-700/20"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Buy Now
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MilkShakes;
