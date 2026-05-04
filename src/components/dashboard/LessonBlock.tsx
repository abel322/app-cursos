'use client'

import { useState } from 'react'
import { 
  GripVertical, 
  FileText, 
  Video, 
  CheckSquare,
  Link as LinkIcon,
  MoreVertical,
  Wand2,
  Eye
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Lesson {
  id: string
  title: string
  objective: string
  order: number
  content?: string
}

interface LessonBlockProps {
  lesson: Lesson
  moduleIndex: number
  lessonIndex: number
}

const lessonTypeIcons = {
  text: FileText,
  video: Video,
  quiz: CheckSquare,
  resource: LinkIcon,
}

export function LessonBlock({ lesson, moduleIndex, lessonIndex }: LessonBlockProps) {
  const [isHovered, setIsHovered] = useState(false)
  const Icon = lessonTypeIcons.text // Por defecto texto

  return (
    <div
      className={cn(
        'group relative p-3 rounded-lg border transition-all cursor-pointer',
        'border-white/10 hover:border-purple-500/50 hover:bg-purple-500/5'
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-3">
        {/* Drag Handle */}
        <button className="opacity-0 group-hover:opacity-100 cursor-grab active:cursor-grabbing hover:text-purple-400 transition-all">
          <GripVertical className="w-4 h-4" />
        </button>

        {/* Icon */}
        <div className="w-8 h-8 rounded-lg bg-slate-800/50 flex items-center justify-center flex-shrink-0">
          <Icon className="w-4 h-4 text-gray-400" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 font-medium">
              {moduleIndex + 1}.{lessonIndex + 1}
            </span>
            <h4 className="text-sm font-medium truncate">{lesson.title}</h4>
          </div>
          {lesson.content && (
            <p className="text-xs text-gray-500 mt-0.5">Con contenido</p>
          )}
        </div>

        {/* Actions (visible on hover) */}
        {isHovered && (
          <div className="flex items-center gap-1">
            <button
              className="p-1.5 hover:bg-white/5 rounded transition-colors"
              title="Vista previa"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              className="p-1.5 hover:bg-white/5 rounded transition-colors"
              title="Generar con IA"
            >
              <Wand2 className="w-4 h-4 text-purple-400" />
            </button>
            <button className="p-1.5 hover:bg-white/5 rounded transition-colors">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
