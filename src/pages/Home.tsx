import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShoppingBag } from 'lucide-react';
import { collections, products, roomInspirations, reviews } from '../data/mockData';
import { motion } from 'motion/react';

export default function Home() {
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000" 
            alt="Aesthetic interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/30"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-cream mb-6 leading-tight"
          >
            Elevate Your Space with Timeless Home Aesthetics
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-cream/90 mb-10 max-w-2xl mx-auto font-light"
          >
            Premium décor pieces designed to bring elegance, comfort, and personality to your home.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/collections" className="w-full sm:w-auto bg-cream text-charcoal px-8 py-4 font-medium tracking-wide hover:bg-gold hover:text-white transition-all">
              Shop Now
            </Link>
            <Link to="/collections" className="w-full sm:w-auto bg-transparent border border-cream text-cream px-8 py-4 font-medium tracking-wide hover:bg-cream/10 transition-all">
              Explore Collections
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 px-6 bg-cream">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Curated Collections</h2>
            <p className="text-charcoal/60 max-w-xl mx-auto">Discover our thoughtfully selected categories designed to transform every corner of your home.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection, index) => (
              <Link to={`/collections?category=${collection.id}`} key={collection.id}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative h-96 overflow-hidden bg-beige cursor-pointer"
                >
                  <img 
                    src={collection.image} 
                    alt={collection.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-80"></div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <h3 className="text-2xl font-serif text-cream mb-2">{collection.name}</h3>
                    <div className="flex items-center text-cream/80 text-sm font-medium group-hover:text-gold transition-colors">
                      <span>Explore</span>
                      <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif mb-4">Best Sellers</h2>
              <p className="text-charcoal/60">Our most loved pieces, chosen by you.</p>
            </div>
            <Link to="/collections" className="hidden md:flex items-center text-sm font-medium hover:text-gold transition-colors border-b border-charcoal hover:border-gold pb-1">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map((product) => (
              <div key={product.id} className="group flex flex-col">
                <Link to={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden bg-beige mb-4 block">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {product.stock < 10 && (
                    <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-xs font-medium tracking-wider uppercase">
                      Low Stock
                    </div>
                  )}
                  <button className="absolute bottom-4 left-4 right-4 bg-white/90 text-charcoal py-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center font-medium hover:bg-charcoal hover:text-white">
                    <ShoppingBag size={18} className="mr-2" /> Quick Add
                  </button>
                </Link>
                <div className="flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-1">
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-serif text-lg hover:text-gold transition-colors">{product.title}</h3>
                    </Link>
                    <span className="font-medium">${product.price}</span>
                  </div>
                  <p className="text-sm text-charcoal/60 mb-2">{product.tagline}</p>
                  <div className="flex items-center mt-auto">
                    <div className="flex text-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <span className="text-xs text-charcoal/50 ml-2">({product.reviews})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center md:hidden">
            <Link to="/collections" className="inline-flex items-center text-sm font-medium hover:text-gold transition-colors border-b border-charcoal hover:border-gold pb-1">
              View All Best Sellers <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Aesthetic Room Inspirations */}
      <section className="py-24 px-6 bg-beige/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Shop The Look</h2>
            <p className="text-charcoal/60 max-w-xl mx-auto">Get inspired by our styled spaces and recreate the aesthetic in your own home.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {roomInspirations.map((room, index) => (
              <motion.div 
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-4 shadow-sm"
              >
                <div className="relative aspect-square overflow-hidden mb-6">
                  <img src={room.image} alt={room.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif text-xl mb-2">{room.title}</h3>
                <p className="text-sm text-charcoal/70 mb-6 italic">"{room.tip}"</p>
                <div className="space-y-4">
                  <h4 className="text-xs font-bold tracking-widest uppercase text-charcoal/50 border-b border-beige pb-2">Featured Items</h4>
                  {room.products.map(productId => {
                    const product = products.find(p => p.id === productId);
                    if (!product) return null;
                    return (
                      <Link to={`/product/${product.id}`} key={product.id} className="flex items-center group">
                        <img src={product.image} alt={product.title} className="w-12 h-12 object-cover bg-beige" />
                        <div className="ml-4 flex-grow">
                          <h5 className="text-sm font-medium group-hover:text-gold transition-colors">{product.title}</h5>
                          <span className="text-xs text-charcoal/60">${product.price}</span>
                        </div>
                        <div className="w-8 h-8 rounded-full border border-beige flex items-center justify-center group-hover:bg-charcoal group-hover:text-white group-hover:border-charcoal transition-colors">
                          <ArrowRight size={14} />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="py-24 px-6 bg-charcoal text-cream text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif mb-8 text-gold-light">Our Philosophy</h2>
          <p className="text-lg md:text-xl leading-relaxed font-light mb-10">
            We believe that your home should be a reflection of your inner peace. 
            Every piece in our collection is thoughtfully curated with a commitment to 
            artistic craftsmanship, modern minimalist design, and sustainable sourcing. 
            We don't just sell décor; we provide the elements to build your sanctuary.
          </p>
          <Link to="/about" className="inline-block border border-gold-light text-gold-light px-8 py-3 hover:bg-gold-light hover:text-charcoal transition-colors font-medium tracking-wide">
            Read Our Story
          </Link>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-24 px-6 bg-cream">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Loved by You</h2>
            <p className="text-charcoal/60">Real homes, real style, real reviews.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white p-8 shadow-sm flex flex-col">
                <div className="flex text-gold mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} />
                  ))}
                </div>
                <p className="text-charcoal/80 mb-6 flex-grow italic">"{review.text}"</p>
                <div className="flex items-center mt-auto">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-beige mr-4">
                    <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="font-medium text-sm">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 bg-beige/50">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-serif mb-4">Join Our Style Club</h2>
          <p className="text-charcoal/70 mb-8">Subscribe to receive 10% off your first purchase, plus exclusive access to new collections and styling tips.</p>
          <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-6 py-4 bg-white border border-transparent focus:outline-none focus:border-gold transition-colors"
              required
            />
            <button 
              type="submit"
              className="bg-charcoal text-cream px-8 py-4 font-medium tracking-wide hover:bg-gold transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
