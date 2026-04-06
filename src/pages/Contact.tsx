import React, { useEffect, useState } from 'react';
import { Mail, Phone, Clock, MapPin, Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="bg-cream min-h-screen pt-12 pb-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif mb-4"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-charcoal/60 max-w-2xl mx-auto"
          >
            We're here to help. Whether you have a question about our products, need styling advice, or want to track an order, our team is ready to assist you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-10 shadow-sm"
          >
            <h2 className="text-2xl font-serif mb-8">Contact Information</h2>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <Mail className="text-gold mr-4 mt-1" size={24} />
                <div>
                  <h3 className="font-medium mb-1">Email Us</h3>
                  <p className="text-charcoal/70 text-sm mb-2">For general inquiries and support:</p>
                  <a href="mailto:hello@aura-aesthetics.com" className="text-charcoal hover:text-gold transition-colors font-medium">hello@aura-aesthetics.com</a>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="text-gold mr-4 mt-1" size={24} />
                <div>
                  <h3 className="font-medium mb-1">Call Us</h3>
                  <p className="text-charcoal/70 text-sm mb-2">Mon-Fri from 9am to 6pm EST.</p>
                  <a href="tel:+15551234567" className="text-charcoal hover:text-gold transition-colors font-medium">+1 (555) 123-4567</a>
                </div>
              </div>

              <div className="flex items-start">
                <MessageCircle className="text-gold mr-4 mt-1" size={24} />
                <div>
                  <h3 className="font-medium mb-1">WhatsApp</h3>
                  <p className="text-charcoal/70 text-sm mb-2">Fastest response for quick questions.</p>
                  <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="text-charcoal hover:text-gold transition-colors font-medium">Chat with us</a>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="text-gold mr-4 mt-1" size={24} />
                <div>
                  <h3 className="font-medium mb-1">Business Hours</h3>
                  <p className="text-charcoal/70 text-sm">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                  <p className="text-charcoal/70 text-sm">Saturday: 10:00 AM - 4:00 PM EST</p>
                  <p className="text-charcoal/70 text-sm">Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-beige">
              <h3 className="font-medium mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-beige flex items-center justify-center text-charcoal hover:bg-gold hover:text-white transition-colors"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-beige flex items-center justify-center text-charcoal hover:bg-gold hover:text-white transition-colors"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-beige flex items-center justify-center text-charcoal hover:bg-gold hover:text-white transition-colors"><Twitter size={18} /></a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-serif mb-8">Send a Message</h2>
            
            {isSubmitted ? (
              <div className="bg-white p-8 text-center shadow-sm border-t-4 border-gold">
                <h3 className="text-xl font-serif mb-2">Thank You!</h3>
                <p className="text-charcoal/70">Your message has been sent successfully. We will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-charcoal/80 mb-2">First Name</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      required
                      className="w-full px-4 py-3 bg-white border border-beige focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-charcoal/80 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      required
                      className="w-full px-4 py-3 bg-white border border-beige focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-charcoal/80 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    className="w-full px-4 py-3 bg-white border border-beige focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-charcoal/80 mb-2">Subject</label>
                  <select 
                    id="subject" 
                    className="w-full px-4 py-3 bg-white border border-beige focus:outline-none focus:border-gold transition-colors appearance-none"
                  >
                    <option>General Inquiry</option>
                    <option>Order Status</option>
                    <option>Returns & Exchanges</option>
                    <option>Styling Advice</option>
                    <option>Press & Partnerships</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-charcoal/80 mb-2">Message</label>
                  <textarea 
                    id="message" 
                    rows={5} 
                    required
                    className="w-full px-4 py-3 bg-white border border-beige focus:outline-none focus:border-gold transition-colors resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-charcoal text-cream py-4 font-medium tracking-wide hover:bg-gold transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
