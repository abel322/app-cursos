/**
 * Validaciones con Zod para inputs de la aplicación
 */

import { z } from 'zod'

/**
 * Schema para generar un curso
 */
export const generateCourseSchema = z.object({
  title: z.string().min(10, 'El título debe tener al menos 10 caracteres').max(200, 'El título es demasiado largo'),
  level: z.enum(['beginner', 'intermediate', 'advanced'], {
    errorMap: () => ({ message: 'Nivel inválido' }),
  }),
  description: z.string().min(50, 'La descripción debe tener al menos 50 caracteres').max(1000, 'La descripción es demasiado larga'),
  audience: z.string().min(10, 'Define el público objetivo').max(200, 'Descripción de audiencia demasiado larga'),
  category: z.string().min(3, 'Selecciona una categoría').max(100, 'Categoría demasiado larga'),
})

export type GenerateCourseInput = z.infer<typeof generateCourseSchema>

/**
 * Schema para crear un módulo
 */
export const createModuleSchema = z.object({
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres').max(200),
  objective: z.string().min(20, 'El objetivo debe ser más descriptivo').max(500),
  order: z.number().int().positive(),
  courseId: z.string().cuid(),
})

/**
 * Schema para crear una lección
 */
export const createLessonSchema = z.object({
  title: z.string().min(5).max(200),
  objective: z.string().min(20).max(500),
  content: z.string().min(100, 'El contenido debe ser más extenso'),
  example: z.string().optional(),
  exercise: z.string().optional(),
  solution: z.string().optional(),
  order: z.number().int().positive(),
  moduleId: z.string().cuid(),
})

/**
 * Schema para filtros de búsqueda
 */
export const courseFiltersSchema = z.object({
  status: z.enum(['DRAFT', 'GENERATING', 'REVIEW', 'PUBLISHED']).optional(),
  level: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']).optional(),
  category: z.string().optional(),
  search: z.string().optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(10),
})

export type CourseFilters = z.infer<typeof courseFiltersSchema>
