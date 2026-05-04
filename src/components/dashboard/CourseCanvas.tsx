'use client'

import { useState } from 'react'
import { Plus, GripVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ModuleCard } from './ModuleCard'
import { glassEffect, cardHover } from '@/lib/design-system'
import { cn } from '@/lib/utils'

interface Module {
  id: string
  title: string
  objective: string
  order: number
  lessons: Lesson[]
}

interface Lesson {
  id: string
  title: string
  objective: string
  order: number
  content?: string
}

interface CourseCanvasProps {
  courseId: string
  modules: Module[]
  onModuleAdd: () => void
  onModuleUpdate: (moduleId: string, data: Partial<Module>) => void
  onLessonAdd: (moduleId: string) => void
}

export function CourseCanvas({
  courseId,
  modules,
  onModuleAdd,
  onModuleUpdate,
  onLessonAdd,
}: CourseCanvasProps) {
  const [selectedModule, setSelectedModule] = useState<string | null>(null)

  return (
    <div className="h-full flex">
      {/* Canvas Principal */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-1">Estructura del Curso</h2>
              <p className="text-gray-400 text-sm">
                Arrastra para reordenar módulos y clases
              </p>
            </div>
            <Button
              onClick={onModuleAdd}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg hover:shadow-purple-500/50"
            >
              <Plus className="w-4 h-4 mr-2" />
              Añadir Módulo
            </Button>
          </div>

          {/* Módulos */}
          {modules.length === 0 ? (
            <EmptyState onAdd={onModuleAdd} />
          ) : (
            <div className="space-y-4">
              {modules.map((module, index) => (
                <ModuleCard
                  key={module.id}
                  module={module}
                  index={index}
                  isSelected={selectedModule === module.id}
                  onSelect={() => setSelectedModule(module.id)}
                  onUpdate={(data) => onModuleUpdate(module.id, data)}
                  onLessonAdd={() => onLessonAdd(module.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Inspector Panel (derecha) */}
      {selectedModule && (
        <div className={cn(
          'w-80 border-l border-white/10 p-6 overflow-y-auto',
          glassEffect
        )}>
          <InspectorPanel moduleId={selectedModule} />
        </div>
      )}
    </div>
  )
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className={cn(
      'rounded-2xl p-12 text-center',
      glassEffect
    )}>
      <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <Plus className="w-8 h-8 text-purple-400" />
      </div>
      <h3 className="text-xl font-semibold mb-2">Comienza tu curso</h3>
      <p className="text-gray-400 mb-6 max-w-sm mx-auto">
        Añade módulos para estructurar tu curso. Puedes usar IA para generar la estructura completa.
      </p>
      <div className="flex gap-3 justify-center">
        <Button
          onClick={onAdd}
          className="bg-gradient-to-r from-purple-500 to-blue-500"
        >
          <Plus className="w-4 h-4 mr-2" />
          Añadir Módulo
        </Button>
        <Button variant="outline" className="border-white/10">
          Generar con IA
        </Button>
      </div>
    </div>
  )
}

function InspectorPanel({ moduleId }: { moduleId: string }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Inspector</h3>
        <p className="text-sm text-gray-400">
          Edita las propiedades del módulo seleccionado
        </p>
      </div>

      {/* Aquí irían los controles de edición */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Título</label>
          <input
            type="text"
            className="w-full px-3 py-2 bg-slate-800/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
            placeholder="Título del módulo"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Objetivo</label>
          <textarea
            rows={3}
            className="w-full px-3 py-2 bg-slate-800/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none resize-none"
            placeholder="¿Qué aprenderán en este módulo?"
          />
        </div>

        <Button className="w-full bg-purple-500/20 text-purple-400 border border-purple-500/30 hover:bg-purple-500/30">
          Generar contenido con IA
        </Button>
      </div>
    </div>
  )
}
