import { motion } from 'framer-motion';
import { Cpu, Zap, Radio, Bot } from 'lucide-react';

const technologies = [
  { icon: Cpu, title: 'Artificial Intelligence', desc: 'AI is fundamentally changing how industries operate by automating complex processes and providing predictive insights.' },
  { icon: Radio, title: 'Smart Cities', desc: 'Integration of IoT devices to optimize city functions, driving economic growth while improving the quality of life.' },
  { icon: Zap, title: 'Renewable Energy', desc: 'Clean energy technologies ensuring sustainable infrastructure for future generations.' },
  { icon: Bot, title: 'Robotics', desc: 'Advanced automation in manufacturing, reducing human error and increasing production efficiency.' }
];

const Innovation = () => {
  return (
    <div className="py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Innovation Showcase</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">Discover the cutting-edge technologies driving sustainable development.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <tech.icon className="h-24 w-24 text-primary dark:text-accent" />
              </div>
              <div className="relative z-10">
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center mb-6">
                  <tech.icon className="h-6 w-6 text-primary dark:text-accent" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{tech.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{tech.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Innovation;
