import { NextRequest, NextResponse } from 'next/server'
import { courseGenerator } from '@/lib/ai/generator'
import { prisma } from '@/lib/db/prisma'
import { generateSlug } from '@/lib/utils'

/**
 * POST /api/generate
 * Genera un curso completo con IA
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { title, level, description, audience, category } = body

    // Validación básica
    if (!title || !level || !description || !audience || !category) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      )
    }

    // Generar idea de curso
    const courseIdea = {
      title,
      level: level as 'beginner' | 'intermediate' | 'advanced',
      description,
      audience,
      category,
      keywords: [],
    }

    // Generar estructura del curso
    console.log('Generando estructura del curso...')
    const structure = await courseGenerator.generateCourseStructure(courseIdea)

    // Crear curso en base de datos
    console.log('Guardando curso en base de datos...')
    const course = await prisma.course.create({
      data: {
        title: courseIdea.title,
        slug: generateSlug(courseIdea.title),
        description: courseIdea.description,
        level: courseIdea.level.toUpperCase() as any,
        category: courseIdea.category,
        audience: courseIdea.audience,
        status: 'DRAFT',
        seoKeywords: courseIdea.keywords,
        // Por ahora sin autor (implementar auth después)
        authorId: 'temp-user-id',
        modules: {
          create: structure.modules.map((module, moduleIndex) => ({
            title: module.module_title,
            objective: module.objective,
            order: moduleIndex + 1,
            lessons: {
              create: module.lessons.map((lesson, lessonIndex) => ({
                title: lesson.lesson_title,
                objective: lesson.objective,
                content: '', // Se llenará después
                order: lessonIndex + 1,
              })),
            },
          })),
        },
      },
      include: {
        modules: {
          include: {
            lessons: true,
          },
        },
      },
    })

    // Generar contenido para las primeras 2 lecciones de cada módulo
    console.log('Generando contenido de lecciones...')
    for (const module of course.modules.slice(0, 2)) {
      for (const lesson of module.lessons.slice(0, 2)) {
        try {
          const lessonContent = await courseGenerator.generateLessonContent({
            courseTitle: course.title,
            courseLevel: course.level.toLowerCase(),
            moduleTitle: module.title,
            lessonTitle: lesson.title,
            lessonObjective: lesson.objective,
          })

          // Actualizar lección con contenido
          await prisma.lesson.update({
            where: { id: lesson.id },
            data: {
              content: lessonContent.content,
              example: lessonContent.example,
              exercise: lessonContent.exercise,
              solution: lessonContent.solution,
              quiz: {
                create: {
                  questions: {
                    create: lessonContent.quiz.map((q) => ({
                      question: q.question,
                      options: q.options,
                      correctAnswer: q.correct_answer,
                      explanation: q.explanation,
                    })),
                  },
                },
              },
              resources: {
                create: lessonContent.resources.map((r) => ({
                  title: r.title,
                  type: r.type.toUpperCase() as any,
                  url: r.url,
                })),
              },
            },
          })
        } catch (error) {
          console.error(`Error generando contenido para lección ${lesson.id}:`, error)
          // Continuar con las demás lecciones
        }
      }
    }

    // Actualizar estado del curso
    await prisma.course.update({
      where: { id: course.id },
      data: { status: 'REVIEW' },
    })

    return NextResponse.json({
      success: true,
      courseId: course.id,
      message: 'Curso generado exitosamente',
    })
  } catch (error) {
    console.error('Error generando curso:', error)
    return NextResponse.json(
      { error: 'Error al generar el curso' },
      { status: 500 }
    )
  }
}
