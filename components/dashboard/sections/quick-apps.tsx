'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  FileText,
  Calendar,
  Users,
  BarChart3,
  Clock,
  Settings,
  Mail,
  HardDrive,
} from 'lucide-react'

const apps = [
  { icon: FileText, label: 'Leave Request', color: 'text-blue-600' },
  { icon: Calendar, label: 'Scheduling', color: 'text-green-600' },
  { icon: Users, label: 'Team Directory', color: 'text-purple-600' },
  { icon: BarChart3, label: 'Analytics', color: 'text-orange-600' },
  { icon: Clock, label: 'Timesheets', color: 'text-pink-600' },
  { icon: Settings, label: 'Settings', color: 'text-gray-600' },
  { icon: Mail, label: 'Email', color: 'text-red-600' },
  { icon: HardDrive, label: 'File Storage', color: 'text-teal-600' },
]

export function QuickApps() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">Quick Access Applications</h2>
      <div className="grid grid-cols-4 md:grid-cols-4 gap-3">
        {apps.map((app) => {
          const Icon = app.icon
          return (
            <Button
              key={app.label}
              variant="outline"
              className="h-auto flex-col gap-2 p-4 rounded-xl border-green-100 hover:bg-green-50 hover:border-green-200"
            >
              <Icon className={`h-6 w-6 ${app.color}`} />
              <span className="text-xs font-medium text-gray-700">{app.label}</span>
            </Button>
          )
        })}
      </div>
    </div>
  )
}
