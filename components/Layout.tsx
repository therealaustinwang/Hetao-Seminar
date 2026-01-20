import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, Users, Mic, MapPin, Info, Home } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: '首页', path: '/', icon: <Home className="w-4 h-4" /> },
    { name: '日程', path: '/program', icon: <Calendar className="w-4 h-4" /> },
    { name: '嘉宾', path: '/speakers', icon: <Users className="w-4 h-4" /> },
    { name: '特邀报告', path: '/talks', icon: <Mic className="w-4 h-4" /> },
    { name: '参会', path: '/attend', icon: <MapPin className="w-4 h-4" /> },
    { name: '组织机构', path: '/organizers', icon: <Info className="w-4 h-4" /> },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      {/* Navigation - NeurIPS Style: Dark, dense, professional */}
      <nav className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-14">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center gap-3">
                <span className="font-bold text-lg tracking-wide">
                  CCF走进深圳河套学院系列活动
                </span>
              </Link>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex md:items-center md:space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-3 py-1.5 rounded text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 ${
                    isActive(item.path)
                      ? 'bg-slate-700 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Panel */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-900">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 ${
                    isActive(item.path)
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 text-slate-600 py-12 border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-slate-900 text-lg font-bold mb-4">Workshop Info</h3>
              <p className="text-sm text-slate-500">
                CCF 走进深圳河套学院暨
                <br />
                 CCF-深圳河套学院Agentic Intelligence for Human–AI Society 研讨会
              </p>
            </div>
            <div>
              <h4 className="text-slate-900 font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/program" className="hover:text-indigo-600 transition">日程 (Program)</Link></li>
                <li><Link to="/speakers" className="hover:text-indigo-600 transition">嘉宾 (Speakers)</Link></li>
                <li><Link to="/attend" className="hover:text-indigo-600 transition">地点 (Venue)</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-semibold mb-4">Contact</h4>
              <p className="text-sm text-slate-500 mb-2">
                深圳河套学院<br />
                Shenzhen Hetao College
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-200 text-center text-xs text-slate-400">
            &copy; 2026 Agentic Intelligence Workshop. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;