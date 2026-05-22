'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function WelcomeHero() {
  return (
    <Card className="border-0 bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl shadow-sm">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back! 👋
        </h1>
        <p className="text-gray-600">
          What do you need help with today? Access company resources, policies, and AI-powered assistance.
        </p>
        <div className="flex gap-3 pt-2">
          <Button className="bg-green-600 hover:bg-green-700 text-white gap-2">
            Get Started <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="border-green-200 text-green-700 hover:bg-green-50">
            Learn More
          </Button>
        </div>
      </div>
    </Card>
  )
}
