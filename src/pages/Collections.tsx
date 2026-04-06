import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, ChevronDown, ShoppingBag } from 'lucide-react';
import { products, collections } from '../data/mockData';
import { motion } from 'motion/react';

export default function Collections() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [activeCategory, setActiveCategory] = useState(categoryParam || 'all');
  const [sortBy, setSortBy] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let result = [...products];
    
    if (activeCategory !== 'all') {
      result = result.filter(p => p.collection === activeCategory);
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // featured - keep original order or sort by isBestSeller
        result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }

    setFilteredProducts(result);
  }, [activeCategory, sortBy]);

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (categoryId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', categoryId);
    }
    setSearchParams(searchParams);
  };

  const currentCollection = collections.find(c => c.id === activeCategory);
  const headerTitle = currentCollection ? currentCollection.name : 'All Collections';
  const headerDesc = currentCollection ? currentCollection.description : 'Explore our complete range of premium décor pieces.';

  return (
    <div className="bg-cream min-h-screen pb-24">
      {/* Header */}
      <div className="bg-charcoal text-cream py-20 px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif mb-4"
        >
          {headerTitle}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-cream/80 max-w-2xl mx-auto font-light"
        >
          {headerDesc}
        </motion.p>
      </div>

      <div className="container mx-auto px-6 mt-12">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-beige gap-4">
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center text-sm font-medium uppercase tracking-wider hover:text-gold transition-colors md:hidden"
          >
            <Filter size={16} className="mr-2" /> Filters
          </button>

          <div className="hidden md:flex space-x-8 overflow-x-auto pb-2 w-full md:w-auto">
            <button 
              onClick={() => handleCategoryChange('all')}
              className={`text-sm font-medium tracking-wide whitespace-nowrap transition-colors ${activeCategory === 'all' ? 'text-gold border-b border-gold pb-1' : 'text-charcoal/60 hover:text-charcoal'}`}
            >
              All
            </button>
            {collections.map(c => (
              <button 
                key={c.id}
                onClick={() => handleCategoryChange(c.id)}
                className={`text-sm font-medium tracking-wide whitespace-nowrap transition-colors ${activeCategory === c.id ? 'text-gold border-b border-gold pb-1' : 'text-charcoal/60 hover:text-charcoal'}`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="flex items-center self-end md:self-auto">
            <span className="text-sm text-charcoal/60 mr-3 hidden sm:inline">Sort by:</span>
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-transparent border border-beige py-2 pl-4 pr-10 text-sm font-medium focus:outline-none focus:border-gold cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-charcoal/60" />
            </div>
          </div>
        </div>

        {/* Mobile Filters (Collapsible) */}
        {isFilterOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="md:hidden mb-8 space-y-4"
          >
            <button 
              onClick={() => { handleCategoryChange('all'); setIsFilterOpen(false); }}
              className={`block w-full text-left py-2 text-sm ${activeCategory === 'all' ? 'text-gold font-medium' : 'text-charcoal/70'}`}
            >
              All Collections
            </button>
            {collections.map(c => (
              <button 
                key={c.id}
                onClick={() => { handleCategoryChange(c.id); setIsFilterOpen(false); }}
                className={`block w-full text-left py-2 text-sm ${activeCategory === c.id ? 'text-gold font-medium' : 'text-charcoal/70'}`}
              >
                {c.name}
              </button>
            ))}
          </motion.div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {filteredProducts.map((product, index) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group flex flex-col"
              >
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
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <h3 className="text-2xl font-serif mb-4">No products found</h3>
            <p className="text-charcoal/60 mb-8">We couldn't find any products matching your current filters.</p>
            <button 
              onClick={() => handleCategoryChange('all')}
              className="bg-charcoal text-cream px-8 py-3 font-medium tracking-wide hover:bg-gold transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
