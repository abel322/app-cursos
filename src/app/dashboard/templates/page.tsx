'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/DashboardLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  LayoutTemplate, 
  Search, 
  Filter,
  Star,
  Download,
  Eye,
  Sparkles
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { glassEffect, cardHover } from '@/lib/design-system'

interface Template {
  id: string
  name: string
  description: string
  category: string
  modules: number
  lessons: number
  level: string
  rating: number
  downloads: number
  isPremium: boolean
}

const mockTemplates: Template[] = [
  {
    id: '1',
    name: 'Curso de Marketing Digital',
    description: 'Plantilla completa con 6 módulos sobre marketing digital',
    category: 'Marketing',
    modules: 6,
    lessons: 24,
    level: 'Principiante',
    rating: 4.8,
    downloads: 1234,
    isPremium: false,
  },
  {
    id: '2',
    name: 'Programación desde Cero',
    description: 'Estructura para enseñar programación a principiantes',
    category: 'Tecnología',
    modules: 8,
    lessons: 32,
    level: 'Principiante',
    rating: 4.9,
    downloads: 2156,
    isPremium: true,
  },
  {
    id: '3',
    name: 'Emprendimiento Digital',
    description: 'Guía completa para emprendedores digitales',
    category: 'Negocios',
    modules: 5,
    lessons: 20,
    level: 'Intermedio',
    rating: 4.7,
    downloads: 892,
    isPremium: false,
  },
  {
    id: '4',
    name: 'Diseño UX/UI Profesional',
    description: 'Plantilla para cursos de diseño de interfaces',
    category: 'Diseño',
    modules: 7,
    lessons: 28,
    level: 'Intermedio',
    rating: 4.9,
    downloads: 1567,
    isPremium: true,
  },
  {
    id: '5',
    name: 'Finanzas Personales',
    description: 'Estructura para enseñar gestión financiera',
    category: 'Finanzas',
    modules: 4,
    lessons: 16,
    level: 'Principiante',
    rating: 4.6,
    downloads: 743,
    isPremium: false,
  },
  {
    id: '6',
    name: 'Inteligencia Artificial',
    description: 'Curso avanzado sobre IA y Machine Learning',
    category: 'Tecnología',
    modules: 10,
    lessons: 40,
    level: 'Avanzado',
    rating: 5.0,
    downloads: 3421,
    isPremium: true,
  },
]

const categories = ['Todos', 'Marketing', 'Tecnología', 'Negocios', 'Diseño', 'Finanzas']

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [showPremiumOnly, setShowPremiumOnly] = useState(false)

  const filteredTemplates = mockTemplates.filter((template) => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'Todos' || template.category === selectedCategory
    const matchesPremium = !showPremiumOnly || template.isPremium
    return matchesSearch && matchesCategory && matchesPremium
  })

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Plantillas de Cursos</h1>
            <p className="text-gray-400">Comienza rápido con plantillas profesionales</p>
          </div>
          <Button className="bg-gradient-to-r from-purple-500 to-blue-500">
            <Sparkles className="w-4 h-4 mr-2" />
            Crear Plantilla
          </Button>
        </div>

        {/* Filters */}
        <div className="space-y-4">
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="search"
              placeholder="Buscar plantillas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap',
                  selectedCategory === category
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                    : 'bg-slate-800/50 text-gray-400 border border-white/10 hover:border-purple-500/30'
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Premium Filter */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="premium"
              checked={showPremiumOnly}
              onChange={(e) => setShowPremiumOnly(e.target.checked)}
              className="w-4 h-4 rounded border-white/10 bg-slate-800/50 text-purple-500 focus:ring-purple-500 focus:ring-offset-0"
            />
            <label htmlFor="premium" className="text-sm text-gray-400">
              Solo plantillas premium
            </label>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className={cn('rounded-2xl p-12 text-center', glassEffect)}>
            <LayoutTemplate className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No se encontraron plantillas</h3>
            <p className="text-gray-400">Intenta con otros filtros de búsqueda</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

function TemplateCard({ template }: { template: Template }) {
  return (
    <Card className={cn(glassEffect, cardHover)}>
      <CardContent className="p-0">
        {/* Thumbnail */}
        <div className="h-40 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-t-xl flex items-center justify-center relative">
          <LayoutTemplate className="w-16 h-16 text-purple-400/50" />
          
          {template.isPremium && (
            <div className="absolute top-3 right-3">
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" />
                Premium
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-lg line-clamp-1">{template.name}</h3>
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm">{template.rating}</span>
            </div>
          </div>

          <p className="text-sm text-gray-400 mb-3 line-clamp-2">{template.description}</p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
            <span>{template.modules} módulos</span>
            <span>•</span>
            <span>{template.lessons} clases</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Download className="w-3 h-3" />
              {template.downloads}
            </span>
          </div>

          {/* Tags */}
          <div className="flex items-center gap-2 mb-4">
            <span className="px-2 py-1 text-xs bg-slate-800/50 rounded-full">
              {template.category}
            </span>
            <span className="px-2 py-1 text-xs bg-slate-800/50 rounded-full">
              {template.level}
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              size="sm"
              className="flex-1 bg-purple-500/20 text-purple-400 border border-purple-500/30 hover:bg-purple-500/30"
            >
              Usar Plantilla
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-white/10"
            >
              <Eye className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
