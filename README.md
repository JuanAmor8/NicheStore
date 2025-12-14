# NicheStore 🛒

E-commerce minimalista de accesorios tecnológicos para desarrolladores y entusiastas.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![Prisma](https://img.shields.io/badge/Prisma-5.0-2D3748?style=flat-square&logo=prisma)

## 📋 Descripción

NicheStore es un proyecto de portafolio que demuestra la implementación de un e-commerce moderno usando las mejores prácticas de desarrollo. El enfoque está en:

- **Código limpio y mantenible**: TypeScript estricto, estructura clara, separación de responsabilidades
- **UX moderna**: Diseño minimalista, animaciones sutiles, experiencia fluida
- **Performance**: Server Components, optimización de imágenes, carga progresiva
- **Arquitectura escalable**: Patrones probados, fácil de extender

## 🚀 Stack Tecnológico

| Tecnología | Propósito |
|------------|-----------|
| **Next.js 14** | Framework full-stack con App Router |
| **TypeScript** | Tipado estático y mejor DX |
| **Tailwind CSS** | Estilos utility-first |
| **shadcn/ui** | Componentes accesibles y personalizables |
| **Prisma** | ORM type-safe para PostgreSQL |
| **Zod** | Validación de esquemas |

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── (shop)/            # Rutas públicas (tienda)
│   │   ├── page.tsx       # Landing page
│   │   ├── products/      # Listado y detalle de productos
│   │   ├── cart/          # Carrito de compras
│   │   └── checkout/      # Flujo de checkout
│   ├── admin/             # Panel de administración
│   └── layout.tsx         # Layout raíz
├── components/
│   ├── ui/                # Componentes base (shadcn/ui)
│   ├── shop/              # Componentes del storefront
│   └── admin/             # Componentes del admin
├── lib/
│   ├── db.ts              # Cliente de Prisma
│   ├── utils.ts           # Utilidades
│   └── validations/       # Esquemas Zod
├── actions/               # Server Actions
├── types/                 # Tipos TypeScript
└── hooks/                 # Custom hooks
```

## 🛠️ Instalación

### Prerrequisitos

- Node.js 18+
- PostgreSQL (local o servicio como Neon/Supabase)
- npm o pnpm

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/niche-store.git
   cd niche-store
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   # Editar .env con tu DATABASE_URL
   ```

4. **Configurar la base de datos**
   ```bash
   # Generar cliente de Prisma
   npm run db:generate
   
   # Aplicar migraciones
   npm run db:push
   
   # Poblar con datos de ejemplo
   npm run db:seed
   ```

5. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

6. Abrir [http://localhost:3000](http://localhost:3000)

## 📦 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Compila para producción |
| `npm run start` | Inicia el servidor de producción |
| `npm run lint` | Ejecuta ESLint |
| `npm run db:push` | Aplica el esquema a la BD |
| `npm run db:generate` | Genera el cliente de Prisma |
| `npm run db:studio` | Abre Prisma Studio |
| `npm run db:seed` | Puebla la BD con datos de ejemplo |

## 🗃️ Modelo de Datos

```
┌─────────────┐     ┌─────────────┐
│  Category   │────<│   Product   │
└─────────────┘     └─────────────┘
                          │
                          │
                    ┌─────┴─────┐
                    │ OrderItem │
                    └─────┬─────┘
                          │
                    ┌─────┴─────┐
                    │   Order   │
                    └───────────┘
```

## 🎨 Decisiones de Diseño

### ¿Por qué Next.js App Router?
- Server Components por defecto = mejor performance
- Layouts anidados = menos código repetido
- Server Actions = mutaciones sin API routes

### ¿Por qué Prisma?
- Type-safety completo con TypeScript
- Migraciones declarativas
- Excelente DX con autocompletado

### ¿Por qué shadcn/ui?
- Componentes accesibles (Radix UI)
- Código copiado, no dependencia
- Totalmente personalizable

## 🚧 Roadmap

- [x] Configuración inicial del proyecto
- [x] Esquema de base de datos
- [x] Landing page
- [x] Listado de productos
- [x] Detalle de producto
- [ ] Carrito con persistencia
- [ ] Flujo de checkout
- [ ] Panel de administración
- [ ] Autenticación admin
- [ ] Integración Stripe (modo test)

## 📄 Licencia

MIT © 2024

---

Desarrollado como proyecto de portafolio para demostrar habilidades en desarrollo full-stack moderno.

