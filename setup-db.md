# 🗄️ Setup de Base de Datos

## Opción 1: Crear Base de Datos Manualmente (Recomendado)

### Usando pgAdmin (GUI):
1. Abre pgAdmin
2. Conecta a tu servidor PostgreSQL (localhost)
3. Click derecho en "Databases" → "Create" → "Database"
4. Nombre: `course_generator`
5. Owner: `postgres`
6. Click "Save"

### Usando psql (Terminal):
1. Abre una terminal
2. Ejecuta:
```bash
psql -U postgres
```
3. Ingresa tu contraseña (20055971)
4. Ejecuta:
```sql
CREATE DATABASE course_generator;
\q
```

### Usando SQL Shell:
1. Busca "SQL Shell (psql)" en el menú de inicio
2. Presiona Enter para todos los valores por defecto
3. Ingresa tu contraseña: 20055971
4. Ejecuta:
```sql
CREATE DATABASE course_generator;
\q
```

## Opción 2: Verificar si ya existe

```sql
-- En psql o SQL Shell
\l
-- Busca 'course_generator' en la lista
```

## Después de crear la base de datos:

Ejecuta en la terminal del proyecto:

```bash
npm run db:push
```

Esto creará todas las tablas automáticamente.

## Verificar que funcionó:

```bash
npm run db:studio
```

Abre http://localhost:5555 y deberías ver todas las tablas.

## Troubleshooting

### Error: "database does not exist"
- La base de datos no se creó. Sigue los pasos de arriba.

### Error: "password authentication failed"
- Verifica la contraseña en `.env`
- Debe ser: `postgresql://postgres:20055971@localhost:5432/course_generator`

### Error: "could not connect to server"
- PostgreSQL no está corriendo
- Inicia el servicio de PostgreSQL desde Services (Windows)
- O desde pgAdmin

## Conexión Actual

Tu archivo `.env` tiene:
```
DATABASE_URL="postgresql://postgres:20055971@localhost:5432/course_generator"
```

Esto significa:
- Usuario: `postgres`
- Contraseña: `20055971`
- Host: `localhost`
- Puerto: `5432`
- Base de datos: `course_generator`
