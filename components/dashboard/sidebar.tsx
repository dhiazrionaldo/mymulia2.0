'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { LogOut } from 'lucide-react';
import Image from 'next/image';
import logo from '@/public/mulia.png';
import { Button } from '@/components/ui/button';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface Category {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  sidebarOpen: boolean;
  activeView: string;
  setActiveView: (id: string) => void;
  activeCategory: string;
  setActiveCategory: (id: string) => void;
  categoryOpen: boolean;
  setCategoryOpen: (open: boolean) => void;
  categories: Category[];
  navigationItems: NavItem[];
  navigationAppItems: NavItem[];
}

export function Sidebar({
  sidebarOpen,
  activeView,
  setActiveView,
  activeCategory,
  setActiveCategory,
  categoryOpen,
  setCategoryOpen,
  categories,
  navigationItems,
  navigationAppItems,
}: SidebarProps) {
  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarOpen ? 220 : 56 }}
      transition={{ duration: 0.3 }}
      className="bg-primary/5 border-r border-slate-200 overflow-hidden flex flex-col shadow-sm flex-shrink-0"
    >
      {/* LOGO/HEADER */}
      <div className={`border-b border-slate-200 flex items-center gap-2 transition-all ${sidebarOpen ? 'p-3' : 'p-3 justify-center'}`}>
        <Image src={logo} alt="MULIA Logo" width={32} height={32} className="flex-shrink-0" />
        {sidebarOpen && (
          <div className="flex flex-col min-w-0">
            <h1 className="text-sm font-bold text-emerald-600 tracking-tight leading-none truncate">MY MULIA</h1>
            <p className="text-[10px] font-medium text-slate-500 tracking-wide mt-0.5 truncate">Centralize Company Portal</p>
          </div>
        )}
      </div>

      {/* MAIN NAVIGATION */}
      <div className={`border-b border-slate-200 space-y-0.5 ${sidebarOpen ? 'p-2' : 'p-2'}`}>
        {navigationItems.map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveView(item.id)}
            title={!sidebarOpen ? item.label : undefined}
            className={`w-full flex items-center gap-2 rounded-lg transition-all text-xs font-semibold ${
              sidebarOpen ? 'px-3 py-2' : 'p-2.5 justify-center'
            } ${
              activeView === item.id ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span className="text-sm flex-shrink-0">{item.icon}</span>
            {sidebarOpen && <span className="truncate">{item.label}</span>}
          </motion.button>
        ))}

        {/* CATEGORY FILTER */}
        <div className="pt-1">
          {sidebarOpen && (
            <Button
              onClick={() => setCategoryOpen(!categoryOpen)}
              className="w-full flex items-center justify-between mb-1 text-[10px] px-3 py-1.5 h-auto"
            >
              <p className="text-[10px] font-bold uppercase">Filter Kategori Berita</p>
              <span className="text-sm leading-none">{categoryOpen ? '−' : '+'}</span>
            </Button>
          )}
          <AnimatePresence>
            {(categoryOpen || !sidebarOpen) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-0.5 overflow-hidden"
              >
                {categories.map((cat) => (
                  <motion.button
                    key={cat.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { setActiveCategory(cat.id); setActiveView('home'); }}
                    title={!sidebarOpen ? cat.label : undefined}
                    className={`w-full flex items-center gap-2 rounded-lg transition-all text-xs font-medium ${
                      sidebarOpen ? 'px-3 py-1.5' : 'p-2.5 justify-center'
                    } ${
                      activeCategory === cat.id && activeView === 'home'
                        ? 'bg-emerald-100 text-emerald-700 shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex-shrink-0">{cat.icon}</span>
                    {sidebarOpen && <span className="truncate">{cat.label}</span>}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* APP AND OTHER */}
      <div className={`border-b border-slate-200 space-y-0.5 overflow-y-auto ${sidebarOpen ? 'p-2' : 'p-2'}`}>
        {sidebarOpen && <p className="text-[10px] font-bold text-slate-400 uppercase px-1 mb-1">Menu Lainnya</p>}
        {navigationAppItems.map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveView(item.id)}
            title={!sidebarOpen ? item.label : undefined}
            className={`w-full flex items-center gap-2 rounded-lg transition-all text-xs font-semibold ${
              sidebarOpen ? 'px-3 py-2' : 'p-2.5 justify-center'
            } ${
              activeView === item.id ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span className="flex-shrink-0">{item.icon}</span>
            {sidebarOpen && <span className="truncate">{item.label}</span>}
          </motion.button>
        ))}
      </div>

      <div className="flex-1" />

      <div className={`border-t border-slate-200 ${sidebarOpen ? 'p-2' : 'p-2'}`}>
        {sidebarOpen ? (
          <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2 rounded-lg transition-colors shadow-md">
            <LogOut size={13} className="mr-1.5" /> Log Out
          </Button>
        ) : (
          <button title="Log Out" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded-lg transition-colors shadow-md flex items-center justify-center">
            <LogOut size={14} />
          </button>
        )}
      </div>
    </motion.aside>
  );
}