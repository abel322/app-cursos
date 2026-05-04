'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sparkles, ArrowLeft, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function GenerateCoursePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    level: 'beginner',
    description: '',
    audience: '',
    category: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [progress, setProgress] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setProgress('Iniciando generación...')

    try {
      // Validación básica
      if (!formData.title || !formData.description || !formData.audience || !formData.category) {
        throw new Error('Todos los campos son requeridos')
      }

      setProgress('Generando estructura del curso...')

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error al generar el curso')
      }

      setProgress('¡Curso generado exitosamente!')

      // Redirigir al curso generado
      setTimeout(() => {
        router.push(`/dashboard/courses/${data.courseId}`)
      }, 1000)
    } catch (err: any) {
      setError(err.message)
      setProgress('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-500" />
              <span className="text-xl font-bold text-gradient">CourseGen AI</span>
            </div>
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver al Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Generar Nuevo Curso</h1>
          <p className="text-gray-400">
            Completa la información y deja que la IA cree tu curso completo
          </p>
        </div>

        <Card className="bg-slate-900/50 border-white/10">
          <CardHeader>
            <CardTitle>Información del Curso</CardTitle>
            <CardDescription>
              Proporciona los detalles básicos. La IA generará el contenido completo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}

            {progress && (
              <div className="mb-6 p-4 bg-purple-500/10 border border-purple-500/50 rounded-lg text-purple-400 text-sm flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                {progress}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Título */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium mb-2">
                  Título del Curso *
                </label>
                <Input
                  id="title"
                  type="text"
                  placeholder="Ej: Marketing Digital para Principiantes"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="bg-slate-800/50 border-white/10 focus:border-purple-500"
                  disabled={loading}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Sé específico y atractivo
                </p>
              </div>

              {/* Nivel */}
              <div>
                <label htmlFor="level" className="block text-sm font-medium mb-2">
                  Nivel *
                </label>
                <select
                  id="level"
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                  className="w-full h-10 px-3 rounded-md bg-slate-800/50 border border-white/10 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  disabled={loading}
                  required
                >
                  <option value="beginner">Principiante</option>
                  <option value="intermediate">Intermedio</option>
                  <option value="advanced">Avanzado</option>
                </select>
              </div>

              {/* Categoría */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium mb-2">
                  Categoría *
                </label>
                <Input
                  id="category"
                  type="text"
                  placeholder="Ej: Marketing, Programación, Negocios"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="bg-slate-800/50 border-white/10 focus:border-purple-500"
                  disabled={loading}
                  required
                />
              </div>

              {/* Descripción */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium mb-2">
                  Descripción *
                </label>
                <textarea
                  id="description"
                  rows={4}
                  placeholder="Describe de qué trata el curso, qué aprenderán los estudiantes..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-md bg-slate-800/50 border border-white/10 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 text-sm"
                  disabled={loading}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Mínimo 50 caracteres
                </p>
              </div>

              {/* Audiencia */}
              <div>
                <label htmlFor="audience" className="block text-sm font-medium mb-2">
                  Público Objetivo *
                </label>
                <Input
                  id="audience"
                  type="text"
                  placeholder="Ej: Emprendedores, Estudiantes, Profesionales"
                  value={formData.audience}
                  onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                  className="bg-slate-800/50 border-white/10 focus:border-purple-500"
                  disabled={loading}
                  required
                />
              </div>

              {/* Botón de generar */}
              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg hover:shadow-purple-500/50 h-12 text-base font-semibold"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Generando curso...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generar Curso con IA
                    </>
                  )}
                </Button>
                <p className="text-xs text-gray-500 text-center mt-2">
                  La generación puede tomar 1-3 minutos
                </p>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="mt-6 bg-blue-500/5 border-blue-500/20">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              ¿Qué se generará?
            </h3>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>• Estructura completa de 5-8 módulos</li>
              <li>• 3-6 clases por módulo</li>
              <li>• Contenido detallado con ejemplos</li>
              <li>• Ejercicios prácticos</li>
              <li>• Quizzes de evaluación</li>
              <li>• Recursos adicionales</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
