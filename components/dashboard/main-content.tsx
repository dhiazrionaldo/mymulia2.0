'use client'

import { WelcomeHero } from './sections/welcome-hero'
import { CompanyNews } from './sections/company-news'
import { MuliaValues } from './sections/mulia-values'
import { QuickApps } from './sections/quick-apps'
import { AISopAssistant } from './sections/ai-sop-assistant'
import { CanteenMenu } from './sections/canteen-menu'
import { CalendarWidget } from './sections/calendar-widget'

export function MainContent() {
  return (
    <div className="flex-1 overflow-auto bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        {/* Left Column - 70% */}
        <div className="lg:col-span-2 space-y-6">
          <WelcomeHero />
          <CompanyNews />
          <MuliaValues />
          <QuickApps />
        </div>

        {/* Right Column - 30% */}
        <div className="space-y-6">
          <AISopAssistant />
          <CanteenMenu />
          <CalendarWidget />
        </div>
      </div>
    </div>
  )
}
