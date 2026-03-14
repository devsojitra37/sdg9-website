import { Link } from 'react-router-dom';
import { Factory, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 text-white font-bold text-xl mb-4">
              <Factory className="h-6 w-6 text-accent" />
              <span>SDG 9 Initiative</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm mb-6">
              Build resilient infrastructure, promote inclusive and sustainable industrialization and foster innovation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github className="h-5 w-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-accent transition-colors">About SDG 9</Link></li>
              <li><Link to="/innovation" className="hover:text-accent transition-colors">Innovation</Link></li>
              <li><Link to="/infrastructure" className="hover:text-accent transition-colors">Infrastructure</Link></li>
              <li><Link to="/industry" className="hover:text-accent transition-colors">Industry</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/blog" className="hover:text-accent transition-colors">Blog & Articles</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
              <li><a href="https://sdgs.un.org/goals/goal9" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">UN Official Page</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 text-sm text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} SDG 9 Initiative. Designed for a sustainable future.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
