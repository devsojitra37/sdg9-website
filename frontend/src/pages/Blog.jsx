import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/blogs');
        setBlogs(res.data);
      } catch (err) {
        console.error('Failed to fetch blogs', err);
        // Fallback mock data in case backend isn't running
        setBlogs([
          {
            _id: '1',
            title: 'The Future of Sustainable Manufacturing',
            content: 'How can industries transition to fully circular economies while maintaining growth margins? We explore the latest policies.',
            createdAt: new Date().toISOString(),
            tags: ['Industry', 'Sustainability']
          },
          {
            _id: '2',
            title: 'IoT Sensors in Public Transit',
            content: 'Case study on how smart sensors reduced public transit wait times by 15% and emissions by 20% in major cities.',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            tags: ['Smart Cities', 'IoT']
          }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div className="py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Latest Insights</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">Articles and news about global infrastructure and innovation.</p>
        </div>

        {loading ? (
          <div className="text-center text-slate-500">Loading articles...</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, i) => (
              <motion.article 
                key={blog._id || i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden flex flex-col"
              >
                <div className="p-6 flex-grow">
                  <div className="flex space-x-2 mb-4">
                    {blog.tags?.map(tag => (
                      <span key={tag} className="text-xs font-semibold text-primary bg-blue-50 dark:bg-blue-900/30 dark:text-accent px-2 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{blog.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">{blog.content.substring(0, 150)}...</p>
                </div>
                <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-700 text-sm text-slate-500 font-medium">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
