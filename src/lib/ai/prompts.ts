/**
 * Sistema de Prompts Profesionales para Generación de Cursos con IA
 * Optimizados para GPT-4 con respuestas en formato JSON
 */

export const PROMPTS = {
  /**
   * Prompt 1: Generador de Ideas de Cursos
   * Genera una lista de ideas de cursos monetizables
   */
  COURSE_IDEAS: `Actúa como un experto en creación de cursos digitales y análisis de mercado.

Genera una lista de {quantity} ideas de cursos altamente demandados y monetizables.

CRITERIOS:
- Nichos rentables: dinero, salud, tecnología, IA, negocios, fitness, habilidades
- Cada curso debe ser específico y resolver un problema concreto
- Evita temas genéricos o saturados
- Prioriza cursos que puedan venderse online fácilmente

FORMATO DE SALIDA (JSON):
{
  "courses": [
    {
      "title": "Título atractivo y específico",
      "level": "beginner|intermediate|advanced",
      "description": "Descripción breve de 2-3 líneas",
      "audience": "Público objetivo específico",
      "category": "Categoría principal",
      "keywords": ["palabra1", "palabra2", "palabra3"]
    }
  ]
}

DISTRIBUCIÓN:
- 40% Principiante
- 40% Intermedio
- 20% Avanzado

Genera la lista completa ahora en formato JSON válido.`,

  /**
   * Prompt 2: Generador de Estructura del Curso
   * Crea la estructura pedagógica completa
   */
  COURSE_STRUCTURE: `Actúa como un diseñador instruccional experto con experiencia en pedagogía digital.

CURSO A ESTRUCTURAR:
- Título: {courseTitle}
- Nivel: {courseLevel}
- Descripción: {courseDescription}
- Audiencia: {courseAudience}

TAREA:
Crea una estructura pedagógica completa y profesional para este curso.

REQUISITOS:
1. Genera entre 5 y 8 módulos
2. Cada módulo debe tener entre 3 y 6 clases
3. Progresión lógica: de lo básico a lo avanzado
4. Cada módulo debe tener un objetivo claro
5. Cada clase debe tener un objetivo de aprendizaje específico

FORMATO DE SALIDA (JSON):
{
  "modules": [
    {
      "module_number": 1,
      "module_title": "Título del módulo",
      "objective": "Objetivo claro del módulo",
      "duration_estimate": "Tiempo estimado en horas",
      "lessons": [
        {
          "lesson_number": 1,
          "lesson_title": "Título de la clase",
          "objective": "Objetivo específico de aprendizaje",
          "type": "theory|practical|mixed"
        }
      ]
    }
  ]
}

PRINCIPIOS PEDAGÓGICOS:
- Aprendizaje progresivo (scaffolding)
- Teoría + Práctica en cada módulo
- Ejemplos del mundo real
- Ejercicios aplicables inmediatamente

Genera la estructura completa ahora en formato JSON válido.`,


  /**
   * Prompt 3: Generador de Contenido de Clase
   * Desarrolla el contenido completo de una lección
   */
  LESSON_CONTENT: `Actúa como un experto instructor y creador de contenido educativo.

CONTEXTO DEL CURSO:
- Curso: {courseTitle}
- Nivel: {courseLevel}
- Módulo: {moduleTitle}
- Clase: {lessonTitle}
- Objetivo: {lessonObjective}

TAREA:
Desarrolla el contenido completo de esta clase de forma profesional y práctica.

ESTRUCTURA REQUERIDA:

1. INTRODUCCIÓN (2-3 párrafos)
   - Por qué es importante este tema
   - Qué aprenderás en esta clase
   - Cómo se conecta con el resto del curso

2. CONTENIDO PRINCIPAL (desarrollo completo)
   - Explicación clara y detallada
   - Conceptos clave bien definidos
   - Paso a paso cuando sea aplicable
   - Usa subtítulos para organizar

3. EJEMPLO PRÁCTICO
   - Caso real y aplicable
   - Paso a paso detallado
   - Código/proceso completo si aplica

4. EJERCICIO PARA EL ESTUDIANTE
   - Tarea práctica clara
   - Instrucciones específicas
   - Criterios de éxito

5. SOLUCIÓN DEL EJERCICIO
   - Respuesta completa
   - Explicación del proceso
   - Alternativas si existen

6. QUIZ DE EVALUACIÓN (4-5 preguntas)

7. RESUMEN Y PRÓXIMOS PASOS
   - Puntos clave de la clase
   - Qué viene en la siguiente clase

8. RECURSOS ADICIONALES (opcional)
   - Herramientas recomendadas
   - Links útiles
   - Lecturas complementarias

FORMATO DE SALIDA (JSON):
{
  "introduction": "Texto de introducción",
  "content": "Contenido principal completo",
  "example": "Ejemplo práctico detallado",
  "exercise": "Ejercicio para el estudiante",
  "solution": "Solución del ejercicio",
  "quiz": [
    {
      "question": "Pregunta clara",
      "options": ["Opción A", "Opción B", "Opción C", "Opción D"],
      "correct_answer": 0,
      "explanation": "Por qué esta es la respuesta correcta"
    }
  ],
  "summary": "Resumen de puntos clave",
  "resources": [
    {
      "title": "Nombre del recurso",
      "type": "video|pdf|link|tool",
      "url": "URL del recurso"
    }
  ]
}

ESTILO:
- Claro y directo
- Orientado a resultados
- Ejemplos del mundo real
- Lenguaje accesible pero profesional

Genera el contenido completo ahora en formato JSON válido.`,

  /**
   * Prompt 4: Optimización SEO y Monetización
   * Optimiza el contenido para búsqueda y afiliados
   */
  SEO_MONETIZATION: `Actúa como un experto en SEO y marketing de afiliados.

CONTENIDO A OPTIMIZAR:
Título: {courseTitle}
Descripción: {courseDescription}
Categoría: {category}

TAREAS:

1. SEO OPTIMIZATION
   - Identifica 5-10 palabras clave principales
   - Sugiere títulos optimizados
   - Meta descripción atractiva (150-160 caracteres)
   - URL slug optimizada

2. CONTENT ENHANCEMENT
   - Mejora títulos para CTR
   - Añade llamadas a la acción estratégicas
   - Optimiza introducción para engagement

3. MONETIZATION STRATEGY
   - Identifica herramientas/productos mencionables
   - Sugiere productos afiliados relevantes
   - Puntos estratégicos para links de afiliados
   - Mantén naturalidad (no spam)

4. CONVERSION OPTIMIZATION
   - CTAs efectivos
   - Puntos de fricción a mejorar
   - Elementos de urgencia/escasez si aplica

FORMATO DE SALIDA (JSON):
{
  "seo": {
    "keywords": ["keyword1", "keyword2"],
    "meta_title": "Título optimizado",
    "meta_description": "Descripción de 150-160 caracteres",
    "slug": "url-slug-optimizado",
    "optimized_headings": ["H1", "H2", "H3"]
  },
  "monetization": {
    "affiliate_opportunities": [
      {
        "product": "Nombre del producto",
        "placement": "Dónde colocarlo",
        "context": "Cómo mencionarlo naturalmente"
      }
    ],
    "ctas": ["CTA 1", "CTA 2"]
  },
  "improvements": ["Mejora 1", "Mejora 2"]
}

Genera las optimizaciones ahora en formato JSON válido.`,

  /**
   * Prompt 5: Generación Masiva (Batch)
   * Genera múltiples cursos de una vez
   */
  BATCH_GENERATION: `Actúa como un sistema automatizado de creación de cursos digitales.

OBJETIVO: Generar {quantity} cursos completos sobre el nicho: {niche}

PARA CADA CURSO:

1. INFORMACIÓN GENERAL
   - Título único y atractivo
   - Nivel (beginner/intermediate/advanced)
   - Descripción (3-4 líneas)
   - Público objetivo específico
   - Categoría

2. ESTRUCTURA COMPLETA
   - 5-7 módulos
   - 3-5 clases por módulo
   - Objetivos claros

3. CONTENIDO DESARROLLADO
   - Al menos 2 clases completas por módulo
   - Incluye: explicación, ejemplo, ejercicio, quiz
   - Contenido listo para publicar

4. OPTIMIZACIÓN
   - Keywords SEO
   - Ideas de monetización
   - Herramientas recomendadas (afiliados)

CRITERIOS DE CALIDAD:
- Contenido único (no repetir entre cursos)
- Aplicabilidad real
- Progresión pedagógica
- Claridad y estructura

FORMATO: JSON array con todos los cursos

DISTRIBUCIÓN DE NIVELES:
- 50% Principiante
- 30% Intermedio
- 20% Avanzado

Genera los {quantity} cursos completos ahora en formato JSON válido.`,
}
