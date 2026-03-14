import { motion } from 'framer-motion';

const Industry = () => {
  return (
    <div className="py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Industry Solutions</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">Modern technologies revolutionizing the industrial sector.</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-700">
          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-8">
            Industrialization is the engine of economic growth. Upgrading infrastructure and retrofitting industries are imperative to make them sustainable, with increased resource-use efficiency and greater adoption of clean and environmentally sound technologies.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-xl">
              <h4 className="font-bold text-xl text-primary dark:text-accent mb-3">IoT in Manufacturing</h4>
              <p className="text-slate-600 dark:text-slate-400">Sensors and software coordinate to create digital twins of physical operations, leading to unprecedented oversight.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-xl">
              <h4 className="font-bold text-xl text-primary dark:text-accent mb-3">AI Quality Control</h4>
              <p className="text-slate-600 dark:text-slate-400">Computer vision models analyze products in real-time on assembly lines, dramatically reducing waste.</p>
            </div>
             <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-xl">
              <h4 className="font-bold text-xl text-primary dark:text-accent mb-3">Predictive Maintenance</h4>
              <p className="text-slate-600 dark:text-slate-400">Data analytics accurately predict when machines need repair, eliminating costly sudden downtimes.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-xl">
              <h4 className="font-bold text-xl text-primary dark:text-accent mb-3">Supply Chain Automation</h4>
              <p className="text-slate-600 dark:text-slate-400">End-to-end autonomous logistics routing matching supply closely with demand, reducing transport carbon.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Industry;
