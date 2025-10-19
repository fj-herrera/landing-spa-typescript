# Landing SPA TypeScript v1.0

Una Single Page Application (SPA) desarrollada en TypeScript para mostrar itinerarios turísticos con funcionalidades avanzadas de filtrado y ofertas.

## 🚀 Características

### Funcionalidades principales
- ✅ Visualización de itinerarios por origen
- ✅ Sistema de fechas con resaltado de ofertas
- ✅ Filtro dinámico por países
- ✅ Arquitectura MVC modular y escalable
- ✅ Configuraciones personalizables

### Tecnologías utilizadas
- **TypeScript** - Lenguaje principal
- **Vite** - Build tool y servidor de desarrollo
- **CSS3** - Estilos y responsive design
- **JSON** - Almacenamiento de datos

## 📁 Estructura del proyecto

```
├── src/
│   ├── components/     # Componentes reutilizables
│   ├── controllers/    # Lógica de control (MVC)
│   ├── core/          # Router y App principal
│   ├── models/        # Modelos de datos
│   ├── services/      # Servicios y lógica de negocio
│   ├── views/         # Vistas de presentación
│   └── config/        # Configuraciones
├── public/
│   ├── assets/        # Imágenes y recursos estáticos
│   ├── data/          # Archivos JSON con datos
│   └── templates/     # Plantillas HTML
├── assets/css/        # Estilos CSS globales
└── index.html         # Punto de entrada

```

## 🛠️ Instalación y uso

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone [URL_DEL_REPOSITORIO]

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build
```

## ⚙️ Configuración

El archivo `src/config/config.ts` permite personalizar:

- **Rutas y URLs** de recursos
- **Activar/desactivar filtrado de fechas**
- **Activar/desactivar filtro de países**
- **Configurar destacados** de portada e itinerarios

```typescript
// Ejemplo de configuración
export const mostrarFiltroPaises = true; // Mostrar filtro de países
export const filtrarFechasPasadas = true; // Filtrar fechas pasadas
```

## 📋 Funcionalidades detalladas

### Sistema de fechas de oferta
- Las fechas marcadas como "oferta" se resaltan visualmente
- Los botones de reserva/PDF solo aparecen si hay fechas de oferta
- Formato dinámico de fechas (ej: "5 y 7 ENE", "1, 5 y 10 MAR")

### Filtro por países
- Dropdown dinámico generado automáticamente
- Filtrado en tiempo real de itinerarios
- Opción "Todos los países" para ver todos los resultados

### Arquitectura MVC
- **Modelos**: Definición de estructuras de datos
- **Vistas**: Presentación e interfaz de usuario  
- **Controladores**: Lógica de negocio y coordinación

## 🎨 Personalización

### Cambiar diseño de itinerarios
1. Modificar `/public/templates/itinerario.html`
2. Actualizar estilos en `/assets/css/itinerario.css`
3. Los marcadores `{{}}` se mantienen para los datos

### Añadir nuevos filtros
1. Crear componente en `/src/components/`
2. Integrar en vista correspondiente
3. Actualizar controlador para manejar eventos

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo LICENSE para más detalles.

## 👨‍💻 Autor

Desarrollado como proyecto educativo para aprender patrones MVC y TypeScript.

---
**Versión**: v1.0  
**Fecha**: Octubre 2025