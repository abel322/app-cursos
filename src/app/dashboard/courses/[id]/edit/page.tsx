'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { DashboardLayout } from '@/components/dashboard/DashboardLayout'
import { CourseCanvas } from '@/components/dashboard/CourseCanvas'
import { AIAssistantModal } from '@/components/dashboard/AIAssistantModal'
import { Button } from '@/components/ui/button'
import { Save, Eye, Share2, Wand2 } from 'lucide-react'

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

export default function CourseEditorPage() {
  const params = useParams()
  const router = useRouter()
  const courseId = params.id as string

  const [modules, setModules] = useState<Module[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showAIModal, setShowAIModal] = useState(false)

  // Cargar curso
  useEffect(() => {
    loadCourse()
  }, [courseId])

  const loadCourse = async () => {
    try {
      // TODO: Implementar carga desde API
      // const response = await fetch(`/api/courses/${courseId}`)
      // const data = await response.json()
      // setModules(data.modules)
      
      // Mock data por ahora
      setModules([
        {
          id: '1',
          title: 'Introducción al Marketing Digital',
          objective: 'Comprender los fundamentos del marketing digital',
          order: 1,
          lessons: [
            {
              id: '1-1',
              title: '¿Qué es el Marketing Digital?',
              objective: 'Definir marketing digital y su importancia',
              order: 1,
              content: 'Contenido de ejemplo...',
            },
            {
              id: '1-2',
              title: 'Canales de Marketing Digital',
              objective: 'Conocer los principales canales',
              order: 2,
            },
          ],
        },
      ])
    } catch (error) {
      console.error('Error loading course:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      // TODO: Implementar guardado
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Curso guardado')
    } catch (error) {
      console.error('Error saving:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleModuleAdd = () => {
    const newModule: Module = {
      id: Date.now().toString(),
      title: 'Nuevo Módulo',
      objective: 'Describe el objetivo de este módulo',
      order: modules.length + 1,
      lessons: [],
    }
    setModules([...modules, newModule])
  }

  const handleModuleUpdate = (moduleId: string, data: Partial<Module>) => {
    setModules(
      modules.map((m) => (m.id === moduleId ? { ...m, ...data } : m))
    )
  }

  const handleLessonAdd = (moduleId: string) => {
    setModules(
      modules.map((m) => {
        if (m.id === moduleId) {
          const newLesson: Lesson = {
            id: `${moduleId}-${Date.now()}`,
            title: 'Nueva Clase',
            objective: 'Describe el objetivo de esta clase',
            order: m.lessons.length + 1,
          }
          return { ...m, lessons: [...m.lessons, newLesson] }
        }
        return m
      })
    )
  }

  const handleAIGenerate = async (prompt: string) => {
    console.log('Generating with AI:', prompt)
    // TODO: Implementar generación con IA
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400">Cargando curso...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      {/* Top Actions Bar */}
      <div className="border-b border-white/10 bg-slate-900/30 backdrop-blur-xl px-6 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">Marketing Digital para Principiantes</h1>
            <p className="text-sm text-gray-400">Última edición: hace 5 minutos</p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-white/10"
              onClick={() => setShowAIModal(true)}
            >
              <Wand2 className="w-4 h-4 mr-2" />
              Asistente IA
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="border-white/10"
            >
              <Eye className="w-4 h-4 mr-2" />
              Vista Previa
            </Button>

            <Button
              size="sm"
              onClick={handleSave}
              disabled={saving}
              className="bg-gradient-to-r from-purple-500 to-blue-500"
            >
              {saving ? (
                <>Guardando...</>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Guardar
                </>
              )}
            </Button>

            <Button
              size="sm"
              className="bg-green-600 hover:bg-green-700"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Publicar
            </Button>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <CourseCanvas
        courseId={courseId}
        modules={modules}
        onModuleAdd={handleModuleAdd}
        onModuleUpdate={handleModuleUpdate}
        onLessonAdd={handleLessonAdd}
      />

      {/* AI Modal */}
      <AIAssistantModal
        isOpen={showAIModal}
        onClose={() => setShowAIModal(false)}
        context="course"
        onGenerate={handleAIGenerate}
      />
    </DashboardLayout>
  )
}
