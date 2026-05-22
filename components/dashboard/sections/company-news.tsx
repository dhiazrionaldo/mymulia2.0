'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'lucide-react'

const newsItems = [
  {
    id: 1,
    title: 'Peresmian PLTS Atap Terbesar Di Indonesia',
    date: '30 Apr 2026 15:38',
    category: 'Energi',
    excerpt:
      'Sebagai produsen ubin keramik dan kaca yang telah berpengalaman selama lebih dari 30 tahun...',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=120&fit=crop',
  },
  {
    id: 2,
    title: 'Kartini\'s Day MK 2026# Fun, Fabulous & Fearless Women',
    date: '21 Apr 2026 18:32',
    category: 'Motivasi',
    excerpt:
      'Rayakan keberagaman dan kekuatan perempuan dalam organisasi kami...',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=120&fit=crop',
  },
  {
    id: 3,
    title: 'Sustainability Newsletter 2025',
    date: '13 May 2026 11:45',
    category: 'Keberlanjutan',
    excerpt:
      'Komitmen kami terhadap lingkungan dan praktik bisnis yang berkelanjutan...',
    image: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=200&h=120&fit=crop',
  },
]

export function CompanyNews() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Company News (Berita)</h2>
        <Button variant="ghost" size="sm" className="text-green-600 hover:bg-green-50">
          View All <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {newsItems.map((news) => (
          <Card
            key={news.id}
            className="border-green-100 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex gap-4 p-4">
              <img
                src={news.image}
                alt={news.title}
                className="h-24 w-32 rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1 flex flex-col gap-2">
                <Badge variant="outline" className="w-fit text-xs border-green-200">
                  {news.category}
                </Badge>
                <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm">
                  {news.title}
                </h3>
                <p className="text-xs text-gray-500">{news.date}</p>
                <Button
                  variant="link"
                  size="sm"
                  className="text-green-600 hover:text-green-700 p-0 h-auto w-fit"
                >
                  Read More →
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
