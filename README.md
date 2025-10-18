# 🌾 Agropluss Frontend - Sistema de Gestión Agrícola

Proyecto Angular 17+ para gestión de categorías, roles y unidades de medida conectado a una API REST backend.

## 📋 Características

- ✅ **Login simulado** con credenciales mock
- ✅ **Dashboard** con estadísticas en tiempo real
- ✅ **CRUD completo** para: Categorías, Roles y Unidades de Medida
- ✅ **Navbar y Sidebar** navegables
- ✅ **Formularios reactivos** con validación
- ✅ **Notificaciones toast** (ngx-toastr)
- ✅ **Confirmaciones de eliminación** (SweetAlert2)
- ✅ **Manejo de errores** global con interceptor
- ✅ **AuthGuard** para protección de rutas
- ✅ **Material Design** con Angular Material

## 🛠️ Tecnologías

- Angular 17+ (Standalone Components)
- TypeScript
- Angular Material
- RxJS
- SweetAlert2
- ngx-toastr

## 📦 Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
ng serve

# O con apertura automática del navegador
ng serve --open
```

La aplicación estará disponible en `http://localhost:4200`

## 🔌 Configuración de API

El backend debe estar corriendo en **`http://localhost:4000`**

Puedes cambiar la URL en: `src/environments/environment.ts`

## 🔐 Credenciales de Prueba

- **Email:** admin@agropluss.com
- **Contraseña:** admin123

## 📁 Estructura del Proyecto

```
src/app/
├── core/                     # Servicios, guards, interceptors, models
├── shared/                   # Componentes compartidos (navbar, sidebar)
├── features/                 # Módulos funcionales (auth, dashboard, CRUDs)
├── app.component.ts
├── app.config.ts
└── app.routes.ts
```

## 📡 Endpoints API Requeridos

### Categorías
- GET `/api/categorias` - Listar todas
- POST `/api/categorias` - Crear
- PUT `/api/categorias/:id` - Actualizar
- DELETE `/api/categorias/:id` - Eliminar

### Roles
- GET `/api/roles` - Listar todos
- POST `/api/roles` - Crear
- PUT `/api/roles/:id` - Actualizar
- DELETE `/api/roles/:id` - Eliminar

### Unidades de Medida
- GET `/api/unidades-medida` - Listar todas
- POST `/api/unidades-medida` - Crear
- PUT `/api/unidades-medida/:id` - Actualizar
- DELETE `/api/unidades-medida/:id` - Eliminar

## 🎓 Para Presentación Universitaria

### Flujos a demostrar:

1. **Login** → Ingresar con credenciales mock
2. **Dashboard** → Ver estadísticas de las 3 entidades
3. **Crear Categoría** → Modal con formulario reactivo
4. **Editar Rol** → Prellenar formulario con datos
5. **Eliminar Unidad** → Confirmación con SweetAlert2
6. **Notificaciones** → Toast en cada acción
7. **Navegación** → Sidebar con items activos
8. **Logout** → Limpiar sesión y redirigir

### Puntos técnicos a mencionar:

- Arquitectura modular (Core/Shared/Features)
- Standalone Components (Angular 17+)
- Reactive Forms con validaciones
- HttpClient + Observables (RxJS)
- AuthGuard para protección de rutas
- Interceptor para manejo global de errores
- Lazy Loading de rutas
- Material Design

## 🐛 Solución de Problemas

### Error de CORS
Asegúrate que tu backend tenga CORS configurado para `http://localhost:4200`

### Puerto ocupado
```bash
ng serve --port 4300
```

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

---

🌾 **Agropluss** - Sistema de Gestión Agrícola
