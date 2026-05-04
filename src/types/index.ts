/**
 * Tipos TypeScript compartidos en toda la aplicación
 */

import { Course, Module, Lesson, Quiz, Question, Resource, Level, Status } from '@prisma/client'

/**
 * Curso con relaciones completas
 */
export type CourseWithRelations = Course & {
  modules: (Module & {
    lessons: (Lesson & {
      quiz: (Quiz & {
        questions: Question[]
      }) | null
      resources: Resource[]
    })[]
  })[]
}

/**
 * Datos para crear un curso
 */
export interface CreateCourseData {
  title: string
  description: string
  level: Level
  category: string
  audience: string
  authorId: string
}

/**
 * Datos para generar un curso con IA
 */
export interface GenerateCourseInput {
  title: string
  level: 'beginner' | 'intermediate' | 'advanced'
  description: string
  audience: string
  category: string
}

/**
 * Respuesta de generación de curso
 */
export interface GenerateCourseResponse {
  success: boolean
  courseId?: string
  error?: string
}

/**
 * Estadísticas del dashboard
 */
export interface DashboardStats {
  totalCourses: number
  publishedCourses: number
  draftCourses: number
  totalLessons: number
}

/**
 * Filtros para listar cursos
 */
export interface CourseFilters {
  status?: Status
  level?: Level
  category?: string
  search?: string
}

/**
 * Opciones de paginación
 */
export interface PaginationOptions {
  page: number
  limit: number
}

/**
 * Respuesta paginada
 */
export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}
