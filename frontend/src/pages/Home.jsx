import { motion } from 'framer-motion';
import { ArrowRight, Activity, Cpu, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-slate-900/95 z-10" />
        
        {/* Placeholder for Hero Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            alt="Modern Infrastructure" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-accent/20 border border-accent/50 text-accent font-semibold text-sm mb-6">
              Sustainable Development Goal 9
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
              Industry, Innovation & Infrastructure
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed">
              Building resilient infrastructure, promoting inclusive and sustainable industrialization, and fostering innovation for a better tomorrow.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/about" className="bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold transition-all flex items-center space-x-2">
                <span>Learn More</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/contact" className="bg-transparent border-2 border-white/30 hover:border-white hover:bg-white/10 text-white px-8 py-4 rounded-lg font-semibold transition-all">
                Get Involved
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm"
            >
              <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-primary dark:text-accent mb-6">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
                <CountUp end={16} duration={2.5} suffix="%" />
              </h3>
              <p className="text-slate-600 dark:text-slate-400 font-medium whitespace-pre-wrap">
                Global GDP share from manufacturing in 2022
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm"
            >
              <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-primary dark:text-accent mb-6">
                <Cpu className="h-6 w-6" />
              </div>
              <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
                <CountUp end={95} duration={2.5} suffix="%" />
              </h3>
              <p className="text-slate-600 dark:text-slate-400 font-medium whitespace-pre-wrap">
                World population covered by a mobile network
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm"
            >
              <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-primary dark:text-accent mb-6">
                <Activity className="h-6 w-6" />
              </div>
              <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
                <CountUp end={2.3} duration={2.5} prefix="$" suffix="T" decimals={1} />
              </h3>
              <p className="text-slate-600 dark:text-slate-400 font-medium whitespace-pre-wrap">
                Global investment in R&D annually
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
            Join the Movement for Better Infrastructure
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            Discover how innovations in technology and sustainable industrialization can empower communities globally.
          </p>
          <Link to="/innovation" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-lg text-white bg-primary hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all">
            Explore Innovations
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
