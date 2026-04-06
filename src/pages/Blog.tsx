import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { blogPosts } from '../data/mockData';
import { motion } from 'motion/react';

export default function Blog() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-cream min-h-screen pb-24">
      {/* Header */}
      <div className="bg-charcoal text-cream py-20 px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif mb-4"
        >
          The Journal
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-cream/80 max-w-2xl mx-auto font-light"
        >
          Insights, inspiration, and guides for elevating your space.
        </motion.p>
      </div>

      <div className="container mx-auto px-6 mt-16">
        {/* Featured Post */}
        {blogPosts.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <Link to={`/blog/${blogPosts[0].id}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white shadow-sm overflow-hidden">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-beige">
                <img 
                  src={blogPosts[0].image} 
                  alt={blogPosts[0].title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="text-xs font-bold tracking-widest uppercase text-gold mb-4">Featured</div>
                <h2 className="text-3xl md:text-4xl font-serif mb-4 group-hover:text-gold transition-colors">{blogPosts[0].title}</h2>
                <p className="text-charcoal/70 mb-6 leading-relaxed">{blogPosts[0].intro}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-sm text-charcoal/50">{blogPosts[0].date}</span>
                  <span className="inline-flex items-center text-sm font-medium group-hover:text-gold transition-colors">
                    Read Article <ArrowRight size={16} className="ml-2" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post, index) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/blog/${post.id}`} className="group flex flex-col h-full bg-white shadow-sm">
                <div className="relative aspect-[4/3] overflow-hidden bg-beige">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs text-charcoal/50 mb-3">{post.date}</span>
                  <h3 className="text-xl font-serif mb-3 group-hover:text-gold transition-colors">{post.title}</h3>
                  <p className="text-charcoal/70 text-sm mb-6 flex-grow">{post.intro}</p>
                  <span className="inline-flex items-center text-sm font-medium group-hover:text-gold transition-colors mt-auto">
                    Read Article <ArrowRight size={16} className="ml-2" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
