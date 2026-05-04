'use client'

import { useState } from 'react'
import { X, Sparkles, Loader2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { glassEffect } from '@/lib/design-system'

interface AIAssistantModalProps {
  isOpen: boolean
  onClose: () => void
  context: 'course' | 'module' | 'lesson'
  onGenerate: (prompt: string) => Promise<void>
}

const suggestions = {
  course: [
    'Genera una estructura completa de 6 módulos',
    'Crea un curso sobre marketing digital',
    'Sugiere temas para un curso de programación',
  ],
  module: [
    'Genera 5 clases para este módulo',
    'Crea ejercicios prácticos',
    'Sugiere recursos adicionales',
  ],
  lesson: [
    'Genera el contenido completo',
    'Crea un quiz de 5 preguntas',
    'Mejora este contenido',
    'Traduce al inglés',
  ],
}

export function AIAssistantModal({
  isOpen,
  onClose,
  context,
  onGenerate,
}: AIAssistantModalProps) {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    try {
      await onGenerate(prompt)
      setPrompt('')
      onClose()
    } catch (error) {
      console.error('Error generating:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={cn(
          'relative w-full max-w-2xl rounded-2xl p-6 shadow-2xl',
          glassEffect
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Asistente IA</h2>
              <p className="text-sm text-gray-400">
                Describe lo que necesitas y la IA lo generará
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Suggestions */}
        <div className="mb-4">
          <p className="text-sm text-gray-400 mb-2">Sugerencias:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions[context].map((suggestion, index) => (
              <button
                key={index}
                onClick={() => setPrompt(suggestion)}
                className="px-3 py-1.5 text-sm bg-slate-800/50 border border-white/10 rounded-lg hover:border-purple-500/50 hover:bg-purple-500/5 transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="mb-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Escribe tu solicitud aquí... Ej: 'Genera 5 clases sobre fundamentos de React'"
            rows={4}
            className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
            disabled={loading}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500">
            La generación puede tomar 30-60 segundos
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={loading}
              className="border-white/10"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="bg-gradient-to-r from-purple-500 to-blue-500"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generando...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Generar
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
