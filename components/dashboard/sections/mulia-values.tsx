'use client'

import { Card } from '@/components/ui/card'
import { Zap, Users, TrendingUp, Shield, Target } from 'lucide-react'

const values = [
  {
    icon: Zap,
    title: 'Motivation',
    description: 'Energize yourself and drive results',
    color: 'bg-orange-500',
  },
  {
    icon: Users,
    title: 'Unity',
    description: 'Collaborate and achieve together',
    color: 'bg-yellow-500',
  },
  {
    icon: TrendingUp,
    title: 'Leadership',
    description: 'Lead with vision and integrity',
    color: 'bg-green-500',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Act with honesty and accountability',
    color: 'bg-gray-500',
  },
  {
    icon: Target,
    title: 'Accountability',
    description: 'Take responsibility for results',
    color: 'bg-blue-500',
  },
]

export function MuliaValues() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">Mulia Values</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {values.map((value) => {
          const Icon = value.icon
          return (
            <Card
              key={value.title}
              className={`border-0 ${value.color} p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer text-white flex flex-col items-center gap-3`}
            >
              <Icon className="h-8 w-8" />
              <h3 className="font-bold text-center text-sm">{value.title}</h3>
              <p className="text-xs text-center opacity-90">{value.description}</p>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
