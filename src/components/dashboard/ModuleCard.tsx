'use client'

import { useState } from 'react'
import { 
  GripVertical, 
  ChevronDown, 
  ChevronRight, 
  Plus, 
  MoreVertical,
  Wand2,
  Trash2,
  Copy
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { glassEffect, cardHover } from '@/lib/design-system'
import { LessonBlock } from './LessonBlock'
import { Button } from '@/components/ui/button'

interface Lesson {
  id: string
  title: string
  objective: string
  order: number
  content?: string
}

interface Module {
  id: string
  title: string
  objective: string
  order: number
  lessons: Lesson[]
}

interface ModuleCardProps {
  module: Module
  index: number
  isSelected: boolean
  onSelect: () => void
  onUpdate: (data: Partial<Module>) => void
  onLessonAdd: () => void
}

export function ModuleCard({
  module,
  index,
  isSelected,
  onSelect,
  onUpdate,
  onLessonAdd,
}: ModuleCardProps) {
  const [isExpanded, setIsExpanded] = useState(true)
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div
      className={cn(
        'rounded-2xl transition-all',
        glassEffect,
        isSelected ? 'ring-2 ring-purple-500/50 shadow-lg shadow-purple-500/20' : cardHover
      )}
      onClick={onSelect}
    >
      {/* Header del Módulo */}
      <div className="p-4 flex items-start gap-3">
        {/* Drag Handle */}
        <button className="mt-1 cursor-grab active:cursor-grabbing hover:text-purple-400 transition-colors">
          <GripVertical className="w-5 h-5" />
        </button>

        {/* Expand/Collapse */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            setIsExpanded(!isExpanded)
          }}
          className="mt-1 hover:text-purple-400 transition-colors"
        >
          {isExpanded ? (
            <ChevronDown className="w-5 h-5" />
          ) : (
            <ChevronRight className="w-5 h-5" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Número y Título */}
          <div className="flex items-start gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold text-purple-400">{index + 1}</span>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">{module.title}</h3>
              <p className="text-sm text-gray-400 line-clamp-2">{module.objective}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-xs text-gray-500 mt-3">
            <span>{module.lessons.length} clases</span>
            <span>•</span>
            <span>~30 min</span>
          </div>
        </div>

        {/* Actions */}
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowMenu(!showMenu)
            }}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-slate-800 border border-white/10 rounded-lg shadow-xl z-10">
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-white/5 flex items-center gap-2">
                <Wand2 className="w-4 h-4" />
                Generar con IA
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-white/5 flex items-center gap-2">
                <Copy className="w-4 h-4" />
                Duplicar
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-white/5 flex items-center gap-2 text-red-400">
                <Trash2 className="w-4 h-4" />
                Eliminar
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lecciones (expandible) */}
      {isExpanded && (
        <div className="px-4 pb-4 space-y-2">
          <div className="ml-8 space-y-2">
            {module.lessons.map((lesson, lessonIndex) => (
              <LessonBlock
                key={lesson.id}
                lesson={lesson}
                moduleIndex={index}
                lessonIndex={lessonIndex}
              />
            ))}

            {/* Botón para añadir clase */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                onLessonAdd()
              }}
              className="w-full p-3 border-2 border-dashed border-white/10 rounded-lg hover:border-purple-500/50 hover:bg-purple-500/5 transition-all flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-purple-400"
            >
              <Plus className="w-4 h-4" />
              Añadir clase
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
