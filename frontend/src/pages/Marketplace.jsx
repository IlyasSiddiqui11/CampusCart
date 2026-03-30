import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';

const CATEGORIES = ['All', 'Electronics', 'Books', 'Gear', 'Stationery', 'Clothing'];

export default function Marketplace() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItems();
  }, [selectedCategory]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      let url = '/api/items';
      if (selectedCategory !== 'All') {
        url = `/api/items/filter?category=${selectedCategory}`;
      }
      const res = await axios.get(url);
      setItems(res.data.content || res.data);
    } catch (err) {
      setError('Could not load items. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) {
      fetchItems();
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`/api/items/search?keyword=${search}`);
      setItems(res.data.content || res.data);
    } catch (err) {
      setError('Search failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-campusBg pt-24 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">Marketplace</h1>
            <p className="text-gray-500 text-lg font-medium">Find what you need, right here on campus.</p>
          </div>
          
          <form onSubmit={handleSearch} className="flex-1 max-w-md w-full relative">
            <input 
              type="text" 
              placeholder="Search items, textbooks, tech..."
              className="w-full bg-campusBg border border-gray-100 shadow-sm rounded-2xl py-4 pl-12 pr-6 text-gray-900 focus:ring-2 focus:ring-campusBlue transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          </form>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar mb-12 pb-2">
          <div className="flex items-center justify-center p-3 bg-campusBg rounded-xl shadow-sm border border-gray-100 mr-2">
            <FunnelIcon className="h-5 w-5 text-campusBlue" />
          </div>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap shadow-sm border ${
                selectedCategory === cat 
                ? 'bg-campusBlue text-white border-campusBlue shadow-campusBlue/20' 
                : 'bg-campusBg text-gray-500 border-gray-100 hover:border-campusBlue/30 hover:text-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        {loading ? (
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 transition-all">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
              <div key={n} className="bg-campusBg rounded-3xl p-4 h-[400px] animate-pulse shadow-sm border border-gray-50">
                <div className="bg-gray-100 rounded-2xl h-56 mb-4"></div>
                <div className="h-4 bg-gray-100 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-100 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-red-500 font-bold mb-4">{error}</p>
            <button onClick={fetchItems} className="bg-campusBlue text-white px-6 py-2 rounded-xl font-bold transition-transform active:scale-95 shadow-lg shadow-campusBlue/20">Retry</button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-gray-200 mb-6 text-7xl font-black">∅</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">No items matched</h3>
            <p className="text-gray-500 mb-8 max-w-xs mx-auto">Try adjusting your search or category filters to find what you're looking for.</p>
            <button 
              onClick={() => { setSearch(''); setSelectedCategory('All'); }}
              className="bg-campusBg border border-gray-200 text-gray-900 px-8 py-3 rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-sm"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
          >
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -8 }}
                  className="bg-campusBg rounded-3xl p-4 shadow-sm hover:shadow-xl border border-gray-100 transition-all group flex flex-col h-full"
                >
                  <div className="relative overflow-hidden rounded-2xl mb-4 h-56 bg-gray-50">
                    <img 
                      src={item.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'} 
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 left-3 bg-campusBg/90 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-campusBlue shadow-sm">
                      {item.category}
                    </div>
                  </div>
                  
                  <div className="flex flex-col flex-1 px-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-gray-900 line-clamp-1 leading-tight group-hover:text-campusBlue transition-colors">{item.title}</h3>
                    </div>
                    <p className="text-gray-400 text-xs line-clamp-2 mb-4 leading-relaxed flex-1 font-medium italic">{item.description}</p>
                    
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                      <span className="text-xl font-black text-gray-900 leading-none tracking-tight">
                        <span className="text-sm font-bold align-top mr-0.5">$</span>
                        {item.price}
                      </span>
                      <button className="bg-campusBlue text-white p-2.5 rounded-xl hover:bg-campusBlue/90 shadow-md shadow-campusBlue/20 transition-all opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
