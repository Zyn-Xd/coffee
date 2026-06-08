import React from 'react'
import { motion } from 'framer-motion'
import { Coffee, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const footerLinks = {
    products: {
      title: 'Products',
      links: ['Shoes', 'Coffee Beans', 'Equipment', 'Accessories', 'Gift Cards'],
    },
    category: {
      title: 'Category',
      links: ['Hot Coffee', 'Cold Brew', 'Milkshakes', 'Pastries', 'Merchandise'],
    },
    company: {
      title: 'Company Info',
      links: ['About Us', 'Contact Us', 'Payment Options', 'Track Order', 'Support', 'Vouchers', 'Size Charts'],
    },
  }

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'Youtube' },
  ]

  const legalLinks = [
    'Data Settings',
    'Cookie Settings',
    'Privacy Policy',
    'Terms And Conditions',
    'Imprint',
  ]

  return (
    <footer id="footer" className="relative bg-mocha-900 text-beige-100">
      {/* Wave Top */}
      <div className="absolute -top-1 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80L48 75C96 70 192 60 288 55C384 50 480 50 576 55C672 60 768 70 864 75C960 80 1056 80 1152 75C1248 70 1344 60 1392 55L1440 50V0H1392C1344 0 1248 0 1152 0C1056 0 960 0 864 0C768 0 672 0 576 0C480 0 384 0 288 0C192 0 96 0 48 0H0V80Z"
            fill="#1f1711"
          />
        </svg>
      </div>

      <div className="section-padding pt-24 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <motion.a
                href="#home"
                className="inline-flex items-center gap-2 mb-6"
                whileHover={{ scale: 1.02 }}
              >
                <Coffee className="w-8 h-8 text-beige-300" />
                <div className="flex flex-col">
                  <span className="font-display text-xl font-bold text-beige-100 tracking-tight">
                    Coffee
                  </span>
                  <span className="text-[10px] text-beige-400 -mt-1 tracking-[0.2em] uppercase font-medium">
                    Solutions
                  </span>
                </div>
              </motion.a>

              <p className="text-beige-400/80 text-sm leading-relaxed mb-6 max-w-xs">
                Crafting exceptional coffee experiences since 2010. We believe every cup tells a story of passion, quality, and dedication.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-beige-400/80 text-sm">
                  <MapPin className="w-4 h-4 text-beige-500" />
                  <span>123 Coffee Lane, Brew City, BC 10001</span>
                </div>
                <div className="flex items-center gap-3 text-beige-400/80 text-sm">
                  <Phone className="w-4 h-4 text-beige-500" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-beige-400/80 text-sm">
                  <Mail className="w-4 h-4 text-beige-500" />
                  <span>hello@coffeesolutions.com</span>
                </div>
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([key, section]) => (
              <div key={key}>
                <h4 className="font-display text-lg font-semibold text-beige-200 mb-5">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-beige-400/70 text-sm hover:text-beige-200 transition-colors duration-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Follow Us */}
            <div>
              <h4 className="font-display text-lg font-semibold text-beige-200 mb-5">
                Follow Us
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full bg-beige-800/50 flex items-center justify-center text-beige-400 hover:bg-beige-700 hover:text-beige-200 transition-colors duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>

              {/* Newsletter */}
              <div className="mt-8">
                <h5 className="text-sm font-semibold text-beige-300 mb-3">Stay Updated</h5>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-4 py-2.5 bg-beige-800/30 border border-beige-700/30 rounded-full text-sm text-beige-200 placeholder-beige-500/50 focus:outline-none focus:border-beige-500/50 transition-colors"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2.5 bg-beige-600 text-mocha-900 text-sm font-semibold rounded-full hover:bg-beige-500 transition-colors"
                  >
                    Join
                  </motion.button>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-beige-800/50 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Legal Links */}
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                {legalLinks.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-beige-500/60 text-xs hover:text-beige-400 transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>

              {/* Copyright */}
              <p className="text-beige-500/50 text-xs">
                &copy; {new Date().getFullYear()} Coffee Solutions. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer