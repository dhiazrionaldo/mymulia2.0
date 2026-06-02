'use client'

import { useState } from 'react'
import { Header } from './header'
import { Sidebar } from './sidebar'
import { MainContent } from './main-content'

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  console.log('Sidebar open:', sidebarOpen)
  return (
    <div className="min-h-screen bg-white">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} />
        <MainContent />
      </div>
    </div>
  )
}
