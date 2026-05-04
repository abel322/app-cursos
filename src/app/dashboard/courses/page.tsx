'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DashboardLayout } from '@/components/dashboard/DashboardLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical,
  Edit,
  Eye,
  Trash2,
  Copy,
  BookOpen,
  Clock,
  Users
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { glassEffect, cardHover } from '@/lib/design-system'

interface Course {
  id: string
  title: string
  description: string
  level: string
  status: string
  modules: number
  lessons: number
  students: number
  updatedAt: string
}

const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Marketing Digital para Principiantes',
    description: 'Aprende los fundamentos del marketing digital desde cero',
    level: 'Principiante',
    status: 'draft',
    modules: 6,
    lessons: 24,
    students: 0,
    updatedAt: '2024-01-15',
  },
  {
    id: '2',
    title: 'Programación en Python',
    description: 'Domina Python desde lo básico hasta proyectos avanzados',
    level: 'Intermedio',
    status: 'published',
    modules: 8,
    lessons: 32,
    students: 156,
    updatedAt: '2024-01-14',
  },
]

export default function CoursesPage() {
  const [courses] = useState<Course[]>(mockCourses)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === 'all' || course.status === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Mis Cursos</h1>
            <p className="text-gray-400">Gestiona y edita tus cursos</p>
          </div>
          <Button
            asChild
            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg hover:shadow-purple-500/50"
          >
            <Link href="/dashboard/generate">
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Curso
            </Link>
          </Button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="search"
              placeholder="Buscar cursos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
            />
          </div>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
          >
            <option value="all">Todos</option>
            <option value="draft">Borradores</option>
            <option value="published">Publicados</option>
          </select>

          <Button variant="outline" size="icon" className="border-white/10">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

function CourseCard({ course }: { course: Course }) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <Card className={cn(glassEffect, cardHover, 'group')}>
      <CardContent className="p-0">
        {/* Thumbnail */}
        <div className="h-40 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-t-xl flex items-center justify-center relative overflow-hidden">
          <BookOpen className="w-16 h-16 text-purple-400/50" />
          
          {/* Status Badge */}
          <div className="absolute top-3 left-3">
            <span
              className={cn(
                'px-2 py-1 text-xs font-medium rounded-full',
                course.status === 'published'
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
              )}
            >
              {course.status === 'published' ? 'Publicado' : 'Borrador'}
            </span>
          </div>

          {/* Menu */}
          <div className="absolute top-3 right-3">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 bg-slate-900/50 backdrop-blur-sm rounded-lg hover:bg-slate-900/80 transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-slate-800 border border-white/10 rounded-lg shadow-xl z-10">
                <Link
                  href={`/dashboard/courses/${course.id}/edit`}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-white/5 flex items-center gap-2 rounded-t-lg"
                >
                  <Edit className="w-4 h-4" />
                  Editar
                </Link>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-white/5 flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Vista Previa
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-white/5 flex items-center gap-2">
                  <Copy className="w-4 h-4" />
                  Duplicar
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-white/5 flex items-center gap-2 text-red-400 rounded-b-lg">
                  <Trash2 className="w-4 h-4" />
                  Eliminar
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-1">{course.title}</h3>
          <p className="text-sm text-gray-400 mb-4 line-clamp-2">{course.description}</p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
            <div className="flex items-center gap-1">
              <BookOpen className="w-3 h-3" />
              <span>{course.modules} módulos</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{course.lessons} clases</span>
            </div>
            {course.status === 'published' && (
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                <span>{course.students}</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              asChild
              size="sm"
              className="flex-1 bg-purple-500/20 text-purple-400 border border-purple-500/30 hover:bg-purple-500/30"
            >
              <Link href={`/dashboard/courses/${course.id}/edit`}>
                <Edit className="w-3 h-3 mr-2" />
                Editar
              </Link>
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

function EmptyState() {
  return (
    <div className={cn('rounded-2xl p-12 text-center', glassEffect)}>
      <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <BookOpen className="w-8 h-8 text-purple-400" />
      </div>
      <h3 className="text-xl font-semibold mb-2">No tienes cursos aún</h3>
      <p className="text-gray-400 mb-6 max-w-sm mx-auto">
        Comienza creando tu primer curso o usa IA para generar uno completo
      </p>
      <div className="flex gap-3 justify-center">
        <Button
          asChild
          className="bg-gradient-to-r from-purple-500 to-blue-500"
        >
          <Link href="/dashboard/generate">
            <Plus className="w-4 h-4 mr-2" />
            Crear Curso
          </Link>
        </Button>
      </div>
    </div>
  )
}
