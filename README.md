# 🎓 Course Generator - Sistema de Generación de Cursos con IA

Sistema SaaS completo para generar cursos digitales de forma automatizada usando Inteligencia Artificial.

## 🚀 Características

- ✅ Generación automatizada de cursos con OpenAI GPT-4
- ✅ Estructura pedagógica profesional
- ✅ Editor visual tipo Notion
- ✅ SEO optimizado
- ✅ Sistema de monetización integrado
- ✅ Dashboard de administración
- ✅ Diseño futurista y moderno

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 14+ (App Router)
- **Lenguaje**: TypeScript
- **Base de Datos**: PostgreSQL + Prisma ORM
- **IA**: OpenAI GPT-4
- **UI**: Tailwind CSS + shadcn/ui
- **Animaciones**: Framer Motion

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd course-generator
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/course_generator"

# OpenAI
OPENAI_API_KEY="sk-..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Configurar la base de datos

```bash
# Generar cliente de Prisma
npm run db:generate

# Crear las tablas en la base de datos
npm run db:push
```

### 5. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
course-generator/
├── src/
│   ├── app/                    # App Router (páginas y API)
│   │   ├── api/               # API Routes
│   │   │   └── generate/      # Endpoint de generación
│   │   ├── layout.tsx         # Layout principal
│   │   ├── page.tsx           # Landing page
│   │   └── globals.css        # Estilos globales
│   ├── components/            # Componentes React
│   │   └── ui/                # Componentes base
│   ├── lib/                   # Lógica de negocio
│   │   ├── ai/                # Servicios de IA
│   │   │   ├── prompts.ts     # Prompts para OpenAI
│   │   │   └── generator.ts   # Generador de cursos
│   │   ├── db/                # Base de datos
│   │   │   └── prisma.ts      # Cliente de Prisma
│   │   └── utils.ts           # Utilidades
│   └── types/                 # TypeScript types
├── prisma/
│   └── schema.prisma          # Schema de base de datos
├── package.json
└── README.md
```

## 🎯 Uso

### Generar un Curso

Envía una petición POST a `/api/generate`:

```typescript
const response = await fetch('/api/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Marketing Digital para Principiantes',
    level: 'beginner',
    description: 'Aprende los fundamentos del marketing digital',
    audience: 'Emprendedores y pequeños negocios',
    category: 'Marketing'
  })
})

const data = await response.json()
console.log(data.courseId) // ID del curso generado
```

## 🗄️ Base de Datos

El schema incluye:

- **User**: Usuarios del sistema
- **Course**: Cursos generados
- **Module**: Módulos de cada curso
- **Lesson**: Clases/lecciones
- **Quiz**: Evaluaciones
- **Question**: Preguntas de los quizzes
- **Resource**: Recursos adicionales
- **GenerationJob**: Trabajos de generación en cola

## 🔑 Variables de Entorno

| Variable | Descripción | Requerida |
|----------|-------------|-----------|
| `DATABASE_URL` | URL de conexión a PostgreSQL | ✅ |
| `OPENAI_API_KEY` | API Key de OpenAI | ✅ |
| `NEXT_PUBLIC_APP_URL` | URL de la aplicación | ✅ |

## 📝 Scripts Disponibles

```bash
npm run dev          # Iniciar servidor de desarrollo
npm run build        # Compilar para producción
npm run start        # Iniciar servidor de producción
npm run lint         # Ejecutar linter
npm run db:push      # Sincronizar schema con base de datos
npm run db:studio    # Abrir Prisma Studio
npm run db:generate  # Generar cliente de Prisma
```

## 🚧 Próximas Funcionalidades

- [ ] Autenticación con NextAuth.js
- [ ] Sistema de colas con BullMQ + Redis
- [ ] Generación masiva (batch de 100+ cursos)
- [ ] Editor visual tipo Notion
- [ ] Dashboard de administración
- [ ] Sistema de pagos con Stripe
- [ ] Publicación automática
- [ ] Analytics y métricas

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue primero para discutir los cambios que te gustaría hacer.

---

**Creado con ❤️ usando Next.js y OpenAI**
