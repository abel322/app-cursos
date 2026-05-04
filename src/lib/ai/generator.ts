/**
 * Servicio de Generación de Cursos con OpenAI
 * Maneja todas las interacciones con la API de OpenAI
 */

import OpenAI from 'openai'
import { PROMPTS } from './prompts'

// Inicializar cliente de OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

/**
 * Tipos para las respuestas de la IA
 */
export interface CourseIdea {
  title: string
  level: 'beginner' | 'intermediate' | 'advanced'
  description: string
  audience: string
  category: string
  keywords: string[]
}

export interface CourseStructure {
  modules: {
    module_number: number
    module_title: string
    objective: string
    duration_estimate: string
    lessons: {
      lesson_number: number
      lesson_title: string
      objective: string
      type: 'theory' | 'practical' | 'mixed'
    }[]
  }[]
}

export interface LessonContent {
  introduction: string
  content: string
  example: string
  exercise: string
  solution: string
  quiz: {
    question: string
    options: string[]
    correct_answer: number
    explanation: string
  }[]
  summary: string
  resources: {
    title: string
    type: 'video' | 'pdf' | 'link' | 'tool'
    url: string
  }[]
}

/**
 * Clase principal del generador de cursos
 */
export class CourseGenerator {
  /**
   * Generar ideas de cursos
   */
  async generateCourseIdeas(quantity: number = 10): Promise<CourseIdea[]> {
    try {
      const prompt = PROMPTS.COURSE_IDEAS.replace('{quantity}', quantity.toString())

      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'Eres un experto en educación digital y análisis de mercado. Respondes siempre en formato JSON válido.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.8,
        max_tokens: 4000,
      })

      const content = response.choices[0].message.content
      if (!content) throw new Error('No se recibió respuesta de OpenAI')

      const parsed = JSON.parse(content)
      return parsed.courses || []
    } catch (error) {
      console.error('Error generando ideas de cursos:', error)
      throw new Error('Error al generar ideas de cursos')
    }
  }

  /**
   * Generar estructura de un curso
   */
  async generateCourseStructure(courseData: {
    title: string
    level: string
    description: string
    audience: string
  }): Promise<CourseStructure> {
    try {
      const prompt = PROMPTS.COURSE_STRUCTURE
        .replace('{courseTitle}', courseData.title)
        .replace('{courseLevel}', courseData.level)
        .replace('{courseDescription}', courseData.description)
        .replace('{courseAudience}', courseData.audience)

      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'Eres un diseñador instruccional experto. Respondes siempre en formato JSON válido.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
        max_tokens: 4000,
      })

      const content = response.choices[0].message.content
      if (!content) throw new Error('No se recibió respuesta de OpenAI')

      return JSON.parse(content)
    } catch (error) {
      console.error('Error generando estructura del curso:', error)
      throw new Error('Error al generar estructura del curso')
    }
  }


  /**
   * Generar contenido de una lección
   */
  async generateLessonContent(lessonData: {
    courseTitle: string
    courseLevel: string
    moduleTitle: string
    lessonTitle: string
    lessonObjective: string
  }): Promise<LessonContent> {
    try {
      const prompt = PROMPTS.LESSON_CONTENT
        .replace('{courseTitle}', lessonData.courseTitle)
        .replace('{courseLevel}', lessonData.courseLevel)
        .replace('{moduleTitle}', lessonData.moduleTitle)
        .replace('{lessonTitle}', lessonData.lessonTitle)
        .replace('{lessonObjective}', lessonData.lessonObjective)

      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'Eres un instructor experto y creador de contenido educativo. Respondes siempre en formato JSON válido.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
        max_tokens: 4000,
      })

      const content = response.choices[0].message.content
      if (!content) throw new Error('No se recibió respuesta de OpenAI')

      return JSON.parse(content)
    } catch (error) {
      console.error('Error generando contenido de lección:', error)
      throw new Error('Error al generar contenido de lección')
    }
  }

  /**
   * Generar un curso completo (estructura + contenido básico)
   */
  async generateCompleteCourse(courseIdea: CourseIdea): Promise<any> {
    try {
      // 1. Generar estructura
      const structure = await this.generateCourseStructure({
        title: courseIdea.title,
        level: courseIdea.level,
        description: courseIdea.description,
        audience: courseIdea.audience,
      })

      // 2. Generar contenido para las primeras 2 lecciones de cada módulo
      const modulesWithContent = await Promise.all(
        structure.modules.map(async (module) => {
          const lessonsWithContent = await Promise.all(
            module.lessons.slice(0, 2).map(async (lesson) => {
              const content = await this.generateLessonContent({
                courseTitle: courseIdea.title,
                courseLevel: courseIdea.level,
                moduleTitle: module.module_title,
                lessonTitle: lesson.lesson_title,
                lessonObjective: lesson.objective,
              })

              return {
                ...lesson,
                content,
              }
            })
          )

          return {
            ...module,
            lessons: lessonsWithContent,
          }
        })
      )

      return {
        ...courseIdea,
        modules: modulesWithContent,
      }
    } catch (error) {
      console.error('Error generando curso completo:', error)
      throw new Error('Error al generar curso completo')
    }
  }

  /**
   * Optimizar contenido para SEO
   */
  async optimizeForSEO(courseData: {
    title: string
    description: string
    category: string
  }): Promise<any> {
    try {
      const prompt = PROMPTS.SEO_MONETIZATION
        .replace('{courseTitle}', courseData.title)
        .replace('{courseDescription}', courseData.description)
        .replace('{category}', courseData.category)

      const response = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: 'Eres un experto en SEO y marketing digital. Respondes siempre en formato JSON válido.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.6,
        max_tokens: 2000,
      })

      const content = response.choices[0].message.content
      if (!content) throw new Error('No se recibió respuesta de OpenAI')

      return JSON.parse(content)
    } catch (error) {
      console.error('Error optimizando para SEO:', error)
      throw new Error('Error al optimizar para SEO')
    }
  }
}

// Exportar instancia única
export const courseGenerator = new CourseGenerator()
