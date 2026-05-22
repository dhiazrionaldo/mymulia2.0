'use client'

import { Menu, Search, Bell, X, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'

import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export function Header({ sidebarOpen, setSidebarOpen }: HeaderProps) {
  return (
    <header className="relative z-10 bg-white border-b border-slate-100 px-3 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between shadow-sm gap-2">
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 sm:p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-700"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>

          <div className="flex-1 max-w-xs sm:max-w-md lg:max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Cari berita, artikel, atau topik..."
                className="w-full bg-slate-50 border border-slate-200 pl-9 pr-3 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all hover:bg-slate-100"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <motion.button whileHover={{ scale: 1.1 }} className="relative p-1.5 sm:p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <Bell size={18} />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </motion.button>
            <div className="flex items-center gap-2 pl-2 sm:pl-4 border-l border-slate-200">
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md flex-shrink-0">K</div>
              <div className="text-xs hidden md:block">
                <p className="font-semibold text-slate-900">Karyawan</p>
                <p className="text-slate-500 text-[10px]">Terminal A</p>
              </div>
            </div>
          </div>
        </header>
  )
}
