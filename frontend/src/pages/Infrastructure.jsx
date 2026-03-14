import { motion } from 'framer-motion';

const Infrastructure = () => {
  return (
    <div className="py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Infrastructure Development</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">Case studies of modern, resilient infrastructures globally.</p>
        </div>

        <div className="space-y-16">
          {[
            {
              title: "Smart Transport Systems",
              desc: "Implementation of advanced tracking and automated routing systems to reduce carbon footprint and optimize logistics.",
              img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop"
            },
            {
              title: "Green Buildings",
              desc: "Constructing energy-efficient habitats utilizing sustainable materials and integrating vertical gardens to clear CO2.",
              img: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1955&auto=format&fit=crop"
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-1">
                <img src={item.img} alt={item.title} className="rounded-2xl shadow-lg w-full h-[300px] object-cover" />
              </div>
              <div className="flex-1 space-y-4">
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Infrastructure;
