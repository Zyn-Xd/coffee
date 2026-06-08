import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Categories from '../components/Categories'
import MilkShakes from '../components/MilkShakes'
import BlogSection from '../components/BlogSection'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <MilkShakes />
        <BlogSection />
      </main>
      <Footer />
    </div>
  )
}

export default Home