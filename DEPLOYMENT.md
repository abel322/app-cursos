# 🚀 Guía de Deployment

## Deployment en Vercel (Recomendado)

### 1. Preparar el Proyecto

```bash
# Asegúrate de que todo funciona localmente
npm run build
```

### 2. Configurar Base de Datos en Producción

Opciones recomendadas:
- **Supabase** (PostgreSQL gratuito)
- **Railway** (PostgreSQL con plan gratuito)
- **Neon** (PostgreSQL serverless)

#### Ejemplo con Supabase:

1. Crea un proyecto en [supabase.com](https://supabase.com)
2. Copia la connection string de PostgreSQL
3. Añade a las variables de entorno de Vercel

### 3. Deploy en Vercel

#### Opción A: Desde la CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel
```

#### Opción B: Desde GitHub

1. Push tu código a GitHub
2. Importa el repositorio en [vercel.com](https://vercel.com)
3. Configura las variables de entorno
4. Deploy automático

### 4. Variables de Entorno en Vercel

En el dashboard de Vercel, añade:

```env
DATABASE_URL=postgresql://...
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_APP_URL=https://tu-dominio.vercel.app
```

### 5. Ejecutar Migraciones

```bash
# Desde tu máquina local, apuntando a producción
DATABASE_URL="postgresql://..." npx prisma db push
```

## Deployment con Docker

### 1. Build de la Imagen

```bash
docker build -t course-generator .
```

### 2. Run del Contenedor

```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  -e OPENAI_API_KEY="sk-..." \
  -e NEXT_PUBLIC_APP_URL="http://localhost:3000" \
  course-generator
```

### 3. Docker Compose (Desarrollo)

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://user:password@postgres:5432/courses
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    depends_on:
      - postgres

  postgres:
    image: postgres:16-alpine
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=courses
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  postgres_data:
```

## Checklist Pre-Deployment

- [ ] Variables de entorno configuradas
- [ ] Base de datos en producción creada
- [ ] Migraciones ejecutadas
- [ ] Build local exitoso
- [ ] Tests pasando (cuando se implementen)
- [ ] Secrets seguros (no en el código)
- [ ] CORS configurado si es necesario
- [ ] Rate limiting implementado
- [ ] Monitoring configurado

## Post-Deployment

### Verificar que todo funciona:

1. **Landing page carga**: `https://tu-dominio.com`
2. **API responde**: `https://tu-dominio.com/api/generate` (POST)
3. **Base de datos conectada**: Verifica logs en Vercel
4. **OpenAI funciona**: Prueba generar un curso

### Monitoring

- **Vercel Analytics**: Habilitado por defecto
- **Sentry**: Para error tracking (recomendado)
- **LogRocket**: Para session replay (opcional)

## Troubleshooting

### Error: "Cannot connect to database"
- Verifica que DATABASE_URL esté correctamente configurada
- Asegúrate de que la IP de Vercel esté permitida en tu DB

### Error: "OpenAI API key invalid"
- Verifica que OPENAI_API_KEY esté configurada
- Asegúrate de que la key tenga créditos

### Error: "Build failed"
- Revisa los logs de build en Vercel
- Asegúrate de que todas las dependencias estén en package.json

## Escalado

### Cuando tu app crezca:

1. **Implementar Redis** para caching
2. **Añadir BullMQ** para colas de trabajos
3. **CDN** para assets estáticos
4. **Database replicas** para lectura
5. **Rate limiting** por usuario
6. **Monitoring avanzado** con DataDog o New Relic

---

¿Necesitas ayuda con el deployment? Abre un issue en GitHub.
