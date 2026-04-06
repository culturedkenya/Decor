import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, RefreshCw, ShieldCheck, ChevronRight, Minus, Plus } from 'lucide-react';
import { products, reviews } from '../data/mockData';
import { motion } from 'motion/react';

export default function Product() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id) || products[0];
  const relatedProducts = products.filter(p => p.collection === product.collection && p.id !== product.id).slice(0, 4);
  
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImage(product.images[0]);
    setQuantity(1);
    setActiveTab('details');
  }, [product]);

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <div className="bg-cream min-h-screen pt-8 pb-24">
      <div className="container mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center text-xs text-charcoal/50 mb-8 uppercase tracking-widest">
          <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
          <ChevronRight size={12} className="mx-2" />
          <Link to="/collections" className="hover:text-charcoal transition-colors">Shop</Link>
          <ChevronRight size={12} className="mx-2" />
          <span className="text-charcoal font-medium">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
          {/* Product Images */}
          <div className="flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible md:w-24 flex-shrink-0">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-24 md:w-full md:h-32 flex-shrink-0 border-2 transition-all ${activeImage === img ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt={`${product.title} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex-grow bg-beige aspect-[4/5] relative overflow-hidden">
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                src={activeImage} 
                alt={product.title} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-serif mb-2">{product.title}</h1>
            <p className="text-lg text-charcoal/60 mb-4 font-light">{product.tagline}</p>
            
            <div className="flex items-center mb-6">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-sm text-charcoal/60 ml-3">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="text-2xl font-medium mb-8">${product.price}</div>

            {/* Quantity and Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center border border-charcoal/20 w-32 h-12">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-full flex items-center justify-center text-charcoal/60 hover:text-charcoal transition-colors"
                >
                  <Minus size={16} />
                </button>
                <div className="flex-grow text-center font-medium">{quantity}</div>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-full flex items-center justify-center text-charcoal/60 hover:text-charcoal transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className={`flex-grow h-12 flex items-center justify-center font-medium tracking-wide transition-all ${
                  isAdding ? 'bg-gold text-white' : 'bg-charcoal text-cream hover:bg-gold'
                }`}
              >
                {isAdding ? 'Added to Cart' : 'Add to Cart'}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y border-beige mb-8">
              <div className="flex items-center text-sm text-charcoal/70">
                <Truck size={18} className="mr-3 text-gold" />
                <span>Free Shipping over $150</span>
              </div>
              <div className="flex items-center text-sm text-charcoal/70">
                <RefreshCw size={18} className="mr-3 text-gold" />
                <span>30-Day Returns</span>
              </div>
              <div className="flex items-center text-sm text-charcoal/70">
                <ShieldCheck size={18} className="mr-3 text-gold" />
                <span>Secure Checkout</span>
              </div>
            </div>

            {/* Tabs */}
            <div>
              <div className="flex space-x-8 border-b border-beige mb-6">
                <button 
                  onClick={() => setActiveTab('details')}
                  className={`pb-2 text-sm font-medium tracking-wide uppercase transition-colors relative ${activeTab === 'details' ? 'text-charcoal' : 'text-charcoal/50 hover:text-charcoal'}`}
                >
                  Details
                  {activeTab === 'details' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-charcoal"></span>}
                </button>
                <button 
                  onClick={() => setActiveTab('shipping')}
                  className={`pb-2 text-sm font-medium tracking-wide uppercase transition-colors relative ${activeTab === 'shipping' ? 'text-charcoal' : 'text-charcoal/50 hover:text-charcoal'}`}
                >
                  Shipping & Returns
                  {activeTab === 'shipping' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-charcoal"></span>}
                </button>
              </div>
              
              <div className="text-sm text-charcoal/80 leading-relaxed">
                {activeTab === 'details' ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <ul className="space-y-2 mb-4 list-disc list-inside">
                      {product.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                    <p className="mb-2"><strong className="font-medium text-charcoal">Material:</strong> {product.material}</p>
                    <p className="mb-2"><strong className="font-medium text-charcoal">Dimensions:</strong> {product.dimensions}</p>
                    {product.care && <p><strong className="font-medium text-charcoal">Care:</strong> {product.care}</p>}
                  </motion.div>
                ) : (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <p className="mb-4">
                      <strong className="font-medium text-charcoal block mb-1">Standard Shipping (3-5 business days)</strong>
                      Free on orders over $150. $9.95 for orders under $150.
                    </p>
                    <p className="mb-4">
                      <strong className="font-medium text-charcoal block mb-1">Express Shipping (1-2 business days)</strong>
                      $24.95 flat rate.
                    </p>
                    <p>
                      <strong className="font-medium text-charcoal block mb-1">Returns</strong>
                      We accept returns within 30 days of delivery. Items must be in original condition and packaging. A $5.95 return shipping fee applies.
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pt-16 border-t border-beige">
            <h2 className="text-2xl font-serif mb-8 text-center">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <div key={p.id} className="group flex flex-col">
                  <Link to={`/product/${p.id}`} className="relative aspect-[4/5] overflow-hidden bg-beige mb-4 block">
                    <img 
                      src={p.image} 
                      alt={p.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex justify-between items-start mb-1">
                    <Link to={`/product/${p.id}`}>
                      <h3 className="font-serif text-lg hover:text-gold transition-colors">{p.title}</h3>
                    </Link>
                    <span className="font-medium">${p.price}</span>
                  </div>
                  <p className="text-sm text-charcoal/60">{p.tagline}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
