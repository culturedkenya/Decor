import React, { useEffect } from 'react';
import { motion } from 'motion/react';

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=2000" 
            alt="Aesthetic interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif text-cream mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-cream/90 font-light"
          >
            Crafting spaces that inspire peace, elegance, and intentional living.
          </motion.p>
        </div>
      </section>

      {/* The Origin */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-serif mb-6">Born from a Passion for Aesthetics</h2>
              <p className="text-charcoal/80 mb-6 leading-relaxed">
                Aura Home Aesthetics began with a simple realization: the spaces we inhabit profoundly affect how we feel. Founded in 2020, our brand emerged from a desire to make high-end, minimalist design accessible to those who appreciate the quiet luxury of a well-curated home.
              </p>
              <p className="text-charcoal/80 leading-relaxed">
                We noticed a gap between mass-produced décor and unattainable luxury. Aura was created to bridge that gap, offering pieces that feel bespoke, crafted with intention, and designed to stand the test of time.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] bg-beige"
            >
              <img 
                src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=800" 
                alt="Artisan crafting" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-6 bg-charcoal text-cream">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-12 text-gold-light">Our Design Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-xl font-serif mb-4">Modern Minimalism</h3>
              <p className="text-cream/70 text-sm leading-relaxed">
                We believe in the power of negative space. Our designs strip away the unnecessary, leaving only what is beautiful and functional.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-serif mb-4">Warmth & Texture</h3>
              <p className="text-cream/70 text-sm leading-relaxed">
                Minimalism doesn't mean cold. We rely on rich textures, natural materials, and warm neutral palettes to create inviting spaces.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-serif mb-4">Timeless Elegance</h3>
              <p className="text-cream/70 text-sm leading-relaxed">
                We ignore fleeting trends. Instead, we focus on classic silhouettes and enduring aesthetics that you will love for years to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center flex-col-reverse md:flex-row-reverse">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-serif mb-6">Commitment to Quality</h2>
              <p className="text-charcoal/80 mb-6 leading-relaxed">
                Every item in our collection is either crafted in our own studio or sourced from artisans who share our dedication to quality. We obsess over the details—the weight of a vase, the weave of a rug, the scent throw of a candle.
              </p>
              <p className="text-charcoal/80 leading-relaxed">
                We prioritize sustainable materials and ethical production methods. When you bring an Aura piece into your home, you're not just buying décor; you're investing in craftsmanship.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] bg-beige"
            >
              <img 
                src="https://images.unsplash.com/photo-1612152505975-64544d2ce85e?auto=format&fit=crop&q=80&w=800" 
                alt="Ceramic details" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
