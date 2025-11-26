# Markdown Notes

Una aplicación web moderna para crear y gestionar notas en Markdown con vista previa en tiempo real.

## 🚀 Características

- ✍️ **Editor de Markdown** con vista previa en tiempo real
- 🏷️ **Sistema de etiquetas** para organizar tus notas
- 🔍 **Búsqueda** por título y etiquetas
- 🎨 **Modo oscuro/claro** con soporte de temas
- 💾 **Persistencia local** - tus notas se guardan automáticamente en el navegador
- 📱 **Interfaz de tres paneles**: lista de notas, editor y vista previa
- ⚡ **Rendimiento optimizado** con React 19 y Vite

## 🛠️ Tecnologías

- **React 19.2.0** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Herramienta de construcción
- **Chakra UI v3** - Sistema de diseño y componentes
- **react-markdown** - Renderizado de Markdown
- **remark-gfm** - Soporte para GitHub Flavored Markdown
- **remark-breaks** - Soporte para saltos de línea
- **next-themes** - Gestión de temas (modo oscuro/claro)
- **Biome** - Linter y formateador de código
- **Vitest** - Framework de testing

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd markdown-notes
```

2. Instala las dependencias:
```bash
pnpm install
```

## 🏃 Desarrollo

Inicia el servidor de desarrollo:

```bash
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🏗️ Construcción

Para crear una versión de producción:

```bash
pnpm build
```

Para previsualizar la versión de producción:

```bash
pnpm preview
```

## 🧹 Linting y Formateo

Formatear código:
```bash
pnpm format
```

Linting:
```bash
pnpm lint
```

Verificar todo (formato + linting):
```bash
pnpm check
```

## 🧪 Testing

Ejecutar tests:
```bash
pnpm test
```

## 📁 Estructura del Proyecto

```
markdown-notes/
├── src/
│   ├── components/
│   │   ├── layout/          # Componentes de layout (HeaderBar, Sidebar, MainPane)
│   │   ├── notes/           # Editor y Preview de notas
│   │   ├── tags/            # Componentes relacionados con etiquetas
│   │   ├── theme/           # Componentes de tema
│   │   └── ui/              # Componentes UI reutilizables
│   ├── types/               # Definiciones de tipos TypeScript
│   ├── hooks/               # Custom hooks
│   ├── utils/               # Utilidades
│   ├── constants/           # Constantes
│   ├── App.tsx              # Componente principal
│   └── main.tsx             # Punto de entrada
├── public/                  # Archivos estáticos
└── package.json
```

## 💡 Uso

1. **Crear una nota**: Haz clic en el botón "+" en la barra superior o en "Create a new note" cuando no hay ninguna nota seleccionada
2. **Editar una nota**: Selecciona una nota de la lista lateral y edita el título o contenido en el panel del editor
3. **Agregar etiquetas**: Escribe una etiqueta en el campo "Add tag..." y presiona Enter
4. **Buscar notas**: Usa la barra de búsqueda para filtrar por título o etiquetas
5. **Filtrar por etiquetas**: Haz clic en las etiquetas en la barra lateral para filtrar las notas
6. **Eliminar una nota**: Haz clic en el icono de basura junto a la nota en la lista lateral
7. **Cambiar tema**: Usa el botón de modo oscuro/claro en la barra superior

## 📝 Notas Técnicas

- Las notas se guardan automáticamente en `localStorage` con un debounce de 500ms
- El formato de almacenamiento es JSON con fechas serializadas como ISO strings
- La aplicación utiliza React hooks para el manejo de estado
- Soporta Markdown estándar y GitHub Flavored Markdown (tablas, tachado, etc.)

## 📄 Licencia

Este proyecto es privado.
