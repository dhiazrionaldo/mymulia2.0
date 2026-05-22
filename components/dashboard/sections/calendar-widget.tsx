'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

export function CalendarWidget() {
  const [month] = useState('May 2026')

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const daysInMonth = 31
  const firstDayOffset = 2 // May 2026 starts on Wednesday
  const today = new Date().getDate()

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const calendarDays = [
    ...Array(firstDayOffset).fill(null),
    ...days,
  ]

  const events = {
    10: 'Team Meeting',
    15: 'Holiday',
    29: 'Deadline',
  }

  return (
    <Card className="border-green-100 p-4 rounded-xl shadow-sm">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900 text-sm">Kalender</h3>
          <div className="flex gap-1">
            <Button size="icon" variant="ghost" className="h-7 w-7">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" className="h-7 w-7">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <p className="text-xs text-gray-500 mb-3">{month}</p>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-semibold text-gray-500 py-1"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, idx) => {
          const hasEvent = day && events[day as keyof typeof events]
          const isToday = day === today
          const isWeekend = (idx + 1) % 7 === 0 || (idx + 1) % 7 === 1

          return (
            <button
              key={idx}
              className={`
                aspect-square text-xs rounded-lg font-medium transition-colors
                ${!day ? 'bg-transparent' : ''}
                ${isToday ? 'bg-green-500 text-white shadow-sm' : ''}
                ${
                  day && !isToday
                    ? `${isWeekend ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:bg-green-50'}`
                    : ''
                }
                ${hasEvent && !isToday ? 'border border-green-300' : ''}
              `}
            >
              {day}
            </button>
          )
        })}
      </div>

      {/* Events */}
      <div className="mt-4 pt-4 border-t border-green-100 space-y-2">
        <p className="text-xs font-semibold text-gray-600">Events</p>
        <div className="space-y-1">
          {Object.entries(events).map(([date, event]) => (
            <div
              key={date}
              className="text-xs text-gray-600 flex gap-2 items-start"
            >
              <span className="font-medium text-green-600 min-w-6">{date}:</span>
              <span>{event}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
