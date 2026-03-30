import React from 'react';
import CartScrollScene from '../components/CartScrollScene';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="bg-campusBg min-h-screen">
      <CartScrollScene />
      
      {/* Featured Section Section */}
      <section className="bg-campusBg py-32 px-8 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl text-center"
        >
          <span className="text-campusBlue font-black uppercase tracking-widest text-sm mb-4 block">The Campus Standard</span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-8 tracking-tight">
            Built by students,<br/>for students.
          </h2>
          <p className="text-gray-500 text-xl font-medium leading-relaxed mb-12">
            CampusCart is the most secure and sustainable way to trade textbooks, 
            electronics, and gear with peers on your campus.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/marketplace" className="bg-campusBlue text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-campusBlue/20 transition-all">
              Go to Marketplace
            </Link>
            <Link to="/register" className="bg-gray-100 text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all">
              Create Account
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats / Proof Section */}
      <section className="bg-campusYellow/5 py-24 px-8 border-y border-campusYellow/10">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }} className="text-center">
            <div className="text-5xl font-black text-gray-900 mb-2">15k+</div>
            <div className="text-gray-500 font-bold uppercase tracking-widest text-sm">Verified Students</div>
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }} className="text-center">
            <div className="text-5xl font-black text-gray-900 mb-2">50+</div>
            <div className="text-5xl animate-pulse inline-block text-campusBlue mb-2">★</div>
            <div className="text-gray-500 font-bold uppercase tracking-widest text-sm">Universities</div>
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }} className="text-center">
            <div className="text-5xl font-black text-gray-900 mb-2">$200k</div>
            <div className="text-gray-500 font-bold uppercase tracking-widest text-sm">Student Savings</div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}

export default Home;
