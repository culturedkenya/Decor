import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, MessageCircle, ChevronRight, Instagram, Facebook, Twitter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDiscount, setShowDiscount] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Show discount popup after 5 seconds
    const timer = setTimeout(() => setShowDiscount(true), 5000);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-charcoal bg-cream">
      {/* Announcement Bar */}
      <div className="bg-charcoal text-cream text-xs py-2 text-center tracking-widest uppercase">
        Free shipping on orders over $150
      </div>

      {/* Sticky Header */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-cream/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-charcoal"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 text-sm font-medium tracking-wide">
            <Link to="/collections" className="hover:text-gold transition-colors">Collections</Link>
            <Link to="/about" className="hover:text-gold transition-colors">About</Link>
            <Link to="/blog" className="hover:text-gold transition-colors">Journal</Link>
          </nav>

          {/* Logo */}
          <Link to="/" className="text-2xl md:text-3xl font-serif font-semibold tracking-tight text-center flex-1 md:flex-none">
            AURA
          </Link>

          {/* Right Icons */}
          <div className="flex items-center space-x-6">
            <Link to="/contact" className="hidden md:block text-sm font-medium hover:text-gold transition-colors">Contact</Link>
            <button className="relative group">
              <ShoppingCart size={20} className="group-hover:text-gold transition-colors" />
              <span className="absolute -top-2 -right-2 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-cream shadow-lg py-6 px-6 flex flex-col space-y-4 md:hidden"
            >
              <Link to="/collections" className="text-lg font-serif border-b border-beige pb-2">Collections</Link>
              <Link to="/about" className="text-lg font-serif border-b border-beige pb-2">About Us</Link>
              <Link to="/blog" className="text-lg font-serif border-b border-beige pb-2">Journal</Link>
              <Link to="/contact" className="text-lg font-serif border-b border-beige pb-2">Contact</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-charcoal text-cream pt-16 pb-8">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-2xl mb-6">AURA</h3>
            <p className="text-sm text-beige/80 leading-relaxed">
              Premium décor pieces designed to bring elegance, comfort, and personality to your home.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-6 text-gold-light">Quick Links</h4>
            <ul className="space-y-3 text-sm text-beige/80">
              <li><Link to="/collections" className="hover:text-white transition-colors">Shop All</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Journal</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-6 text-gold-light">Customer Care</h4>
            <ul className="space-y-3 text-sm text-beige/80">
              <li><Link to="#" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Care Instructions</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-6 text-gold-light">Connect</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="text-beige/80 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-beige/80 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-beige/80 hover:text-white transition-colors"><Twitter size={20} /></a>
            </div>
            <p className="text-sm text-beige/80 mb-2">Email: hello@aura-aesthetics.com</p>
            <p className="text-sm text-beige/80">Phone: +1 (555) 123-4567</p>
          </div>
        </div>
        <div className="container mx-auto px-6 pt-8 border-t border-beige/20 text-center text-xs text-beige/60">
          &copy; {new Date().getFullYear()} Aura Home Aesthetics. All rights reserved.
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/15551234567" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>

      {/* Discount Popup */}
      <AnimatePresence>
        {showDiscount && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-cream rounded-xl shadow-2xl max-w-md w-full overflow-hidden relative"
            >
              <button 
                onClick={() => setShowDiscount(false)}
                className="absolute top-4 right-4 text-charcoal/50 hover:text-charcoal z-10"
              >
                <X size={20} />
              </button>
              <div className="h-40 bg-[url('https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center"></div>
              <div className="p-8 text-center">
                <h3 className="font-serif text-2xl mb-2">Join Our Style Club</h3>
                <p className="text-sm text-charcoal/70 mb-6">
                  Get 10% off your first purchase and exclusive access to new collections.
                </p>
                <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setShowDiscount(false); }}>
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full px-4 py-3 bg-white border border-beige rounded-none focus:outline-none focus:border-gold transition-colors"
                    required
                  />
                  <button 
                    type="submit"
                    className="w-full bg-charcoal text-cream py-3 font-medium tracking-wide hover:bg-gold transition-colors"
                  >
                    Unlock 10% Off
                  </button>
                </form>
                <button 
                  onClick={() => setShowDiscount(false)}
                  className="mt-4 text-xs text-charcoal/50 hover:underline"
                >
                  No thanks, I prefer paying full price
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
