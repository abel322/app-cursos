# ⚡ Quick Start - Comenzar en 5 Minutos

## 🎯 Objetivo

Tener el sistema funcionando localmente y generar tu primer curso con IA.

## 📋 Pre-requisitos

- Node.js 18+ instalado
- PostgreSQL instalado y corriendo
- Cuenta de OpenAI con API key

## 🚀 Pasos

### 1. Instalar Dependencias (1 min)

```bash
cd course-generator
npm install
```

### 2. Configurar Variables de Entorno (1 min)

Edita el archivo `.env.local`:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/course_generator"
OPENAI_API_KEY="sk-tu-api-key-de-openai"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Crear Base de Datos (1 min)

```bash
# Crear la base de datos en PostgreSQL
createdb course_generator

# O desde psql:
# psql -U postgres
# CREATE DATABASE course_generator;
```

### 4. Configurar Prisma (1 min)

```bash
# Generar cliente de Prisma
npm run db:generate

# Crear tablas en la base de datos
npm run db:push
```

### 5. Iniciar Servidor (30 seg)

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

### 6. Generar tu Primer Curso (1 min)

#### Opción A: Desde la UI (próximamente)

Navega a `/generate` y completa el formulario.

#### Opción B: Desde la API (ahora)

```bash
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Marketing Digital para Principiantes",
    "level": "beginner",
    "description": "Aprende los fundamentos del marketing digital desde cero. Ideal para emprendedores y pequeños negocios que quieren aumentar su presencia online.",
    "audience": "Emprendedores y dueños de pequeños negocios",
    "category": "Marketing"
  }'
```

O usa este script Node.js:

```javascript
// test-generate.js
async function generateCourse() {
  const response = await fetch('http://localhost:3000/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Marketing Digital para Principiantes',
      level: 'beginner',
      description: 'Aprende los fundamentos del marketing digital desde cero.',
      audience: 'Emprendedores',
      category: 'Marketing'
    })
  })
  
  const data = await response.json()
  console.log('Curso generado:', data)
}

generateCourse()
```

```bash
node test-generate.js
```

## 🎉 ¡Listo!

Tu primer curso se está generando. Esto puede tomar 1-2 minutos.

## 🔍 Ver el Curso Generado

### Opción 1: Prisma Studio

```bash
npm run db:studio
```

Abre [http://localhost:5555](http://localhost:5555) y navega a la tabla `Course`.

### Opción 2: PostgreSQL

```bash
psql -U postgres -d course_generator

SELECT id, title, status FROM "Course";
```

## 📊 Estructura del Curso Generado

El curso incluye:
- ✅ Título y descripción
- ✅ 5-8 módulos estructurados
- ✅ 3-6 clases por módulo
- ✅ Contenido completo para las primeras 2 clases de cada módulo
- ✅ Ejemplos prácticos
- ✅ Ejercicios
- ✅ Quizzes de evaluación
- ✅ Recursos adicionales

## 🐛 Troubleshooting

### Error: "Cannot connect to database"

```bash
# Verifica que PostgreSQL esté corriendo
pg_isready

# Verifica la conexión
psql -U postgres -d course_generator
```

### Error: "OpenAI API key invalid"

- Verifica que tu API key sea correcta
- Asegúrate de tener créditos en tu cuenta de OpenAI
- Visita: https://platform.openai.com/api-keys

### Error: "Module not found"

```bash
# Reinstala dependencias
rm -rf node_modules package-lock.json
npm install
```

### La generación tarda mucho

Es normal. La generación de un curso completo puede tomar 1-3 minutos porque:
- Se hacen múltiples llamadas a OpenAI
- Se genera contenido extenso
- Se crean quizzes y recursos

## 📚 Próximos Pasos

1. **Explora el código**: Revisa `src/lib/ai/prompts.ts` para ver los prompts
2. **Personaliza**: Modifica los prompts según tus necesidades
3. **Añade features**: Implementa el dashboard, editor, etc.
4. **Deploy**: Sigue `DEPLOYMENT.md` para publicar

## 💡 Tips

- **Costos de OpenAI**: Cada curso cuesta ~$0.50-$1.00 en créditos de API
- **Rate Limits**: OpenAI tiene límites de requests por minuto
- **Calidad**: Ajusta `temperature` en `generator.ts` para más/menos creatividad
- **Idioma**: Los prompts están en español, los cursos se generan en español

## 🆘 ¿Necesitas Ayuda?

- Revisa `README.md` para documentación completa
- Revisa `PLAN-SISTEMA-CURSOS.md` para la arquitectura completa
- Abre un issue en GitHub

---

**¡Felicidades! Ya tienes tu sistema de generación de cursos funcionando** 🎉
