# Prueba Técnica: CRUD de Usuarios con Next.js

Esta aplicación web implementa un CRUD (Create, Read, Update, Delete) completo de usuarios utilizando Next.js, Tailwind CSS y siguiendo la arquitectura Atomic Design. La aplicación se conecta a la API pública de [JSONPlaceholder](https://jsonplaceholder.typicode.com/) para realizar operaciones sobre usuarios.

## Características

- **Framework**: Next.js 16 con App Router
- **Axios**: Cliente HTTP para realizar peticiones a la API
- **Estilos**: Tailwind CSS para diseño responsive y moderno
- **Arquitectura**: Atomic Design (atoms, organisms, templates, vistas)
- **API**: Conexión a JSONPlaceholder para simulación de operaciones CRUD
- **localStorage API**: Para persistencia de datos en el navegador
- **Animaciones**: Transiciones fluidas con Framer Motion
- **Sonner**: Sistema de notificaciones toast
- **TypeScript**: Lenguaje de tipado estático

## Estructura del Proyecto

El proyecto sigue la arquitectura:

```
app/
├─ components/
│  ├─ atoms/        # Componentes básicos: Button, Input, Spinner
│  ├─ hooks/        # Custom hooks para lógica reutilizable
│  ├─ organisms/    # Componentes complejos: UserCard, UserForm, Modal
│  ├─ templates/    # Layouts y estructuras de página con animaciones 
│  └─ views/        # Componentes de vista específicos por feature
│     └─ user/      # Componentes específicos para la gestión de usuarios
├─ lib/
│  ├─ services/     # Servicios organizados por features
│  │  ├─ config/    # Configuración de servicios (API base)
│  │  └─ users/     # Servicios relacionados con usuarios
│  │     ├─ user.server.ts  # Operaciones del lado del servidor
│  │     └─ user.service.ts # Operaciones del lado del cliente
│  ├─ types/        # Definición de tipos para toda la aplicación
│  └─ utils/        # Utilidades generales separadas por dominio
│     └─ avatar.ts  # Funciones para la generación de avatares
└─ page.tsx         # Componente de servidor con hydratación al cliente
```

## Comenzando

### Requisitos previos

- Node.js (versión 18 o superior)
- pnpm, npm o yarn

### Instalación

1. Clona este repositorio
2. Instala las dependencias:

```bash
pnpm install
# o npm install
# o yarn install
```

El proyecto ya incluye todas las dependencias necesarias en el package.json.

### Ejecución

#### Desarrollo

Inicia el servidor de desarrollo:

```bash
pnpm dev
# o npm run dev
# o yarn dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

#### Producción

Para generar una versión de producción y ejecutarla:

```bash
# Construir la aplicación
pnpm build
# o npm run build
# o yarn build

# Ejecutar la versión de producción
pnpm start
# o npm start
# o yarn start
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

### Uso de la aplicación

1. **Visualizar usuarios**: Al cargar la aplicación verás la lista de usuarios obtenida de JSONPlaceholder.
2. **Buscar Usuarios**: Puedes buscar usuarios por nombre o username escribiendo en el campo de búsqueda.
2. **Crear usuario**: Haz clic en el botón "Crear Usuario" y completa el formulario.
3. **Editar usuario**: Haz clic en el icono de edición en cualquier tarjeta de usuario.
4. **Eliminar usuario**: Haz clic en el icono de eliminación en cualquier tarjeta de usuario.
5. **Restaurar datos originales**: Usa el botón "Restaurar datos" para volver a los datos originales. (Se borrará el localStorage y se recargarán los datos de la API)

## Capturas de pantalla

<p align="center">
  <img src="./public/desktop.png" alt="Vista de escritorio" width="800" />
  <br>
  <em>Vista de escritorio - Dashboard de usuarios</em>
</p>

<p align="center">
  <img src="./public/responsive.png" alt="Vista responsive" width="400" />
  <br>
  <em>Vista responsive - Diseño adaptable para dispositivos móviles</em>
</p>

### API y Manejo de Datos con LocalStorage

La aplicación se conecta a la API de JSONPlaceholder para la carga inicial de datos, pero todas las operaciones CRUD se manejan localmente usando localStorage:

1. **Carga inicial**: Los datos se obtienen de JSONPlaceholder API.
2. **Persistencia local**: Todos los cambios (creación, actualización, eliminación) se almacenan en localStorage.
3. **Priorización de datos**: Al recargar la página, el sistema prioriza los datos almacenados en localStorage sobre los datos del servidor.
4. **Botón de restauración**: La aplicación incluye un botón "Restaurar datos" que permite volver a los datos originales de la API, eliminando todos los cambios locales.
5. **Recuperación automática**: Si eliminas todas las tarjetas de usuario y actualizas la página, la aplicación detecta que no hay datos en el localStorage y automáticamente vuelve a cargar los usuarios desde el servidor JSONPlaceholder.

#### Comportamiento de persistencia

- **Con datos en localStorage**: Cualquier modificación (crear, editar, eliminar usuarios) persiste entre recargas de página.
- **Sin datos en localStorage**: Si borras todos los usuarios y recargas la página, el sistema detecta que el localStorage está vacío y recupera automáticamente los datos originales desde JSONPlaceholder.
- **Persistencia selectiva**: Puedes eliminar algunos usuarios y crear otros nuevos, y todos estos cambios se mantendrán al recargar la página.

