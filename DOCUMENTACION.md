# Documentación del Proyecto

## Archivos en la raíz

- **index.html**: Archivo principal HTML de la aplicación. Es el punto de entrada para la SPA y donde se monta el frontend.
- **package.json**: Define las dependencias, scripts y metadatos del proyecto. Es esencial para gestionar el proyecto con npm/yarn.
- **src.zip**: Probablemente un respaldo o archivo comprimido del directorio `src`. No es necesario para la ejecución normal.
- **tsconfig.json**: Configuración de TypeScript. Define opciones de compilación, rutas y exclusiones.
- **typedoc.json**: Configuración para TypeDoc, una herramienta que genera documentación a partir de comentarios en el código TypeScript.
- **vite.config.ts**: Configuración de Vite, el bundler y servidor de desarrollo utilizado en el proyecto.

## Directorios principales

- **assets/**: Contiene archivos de estilos CSS globales y específicos para la aplicación.
  - `css/`: Incluye archivos como `global.css`, `main.css`, `responsive.css` e `itinerario.css` para definir estilos generales y específicos de la SPA.

- **public/**: Incluye recursos estáticos accesibles públicamente.
  - `assets/img/`: Imágenes y gráficos utilizados en la interfaz.
  - `assets/video-inicio.mp4`: Video de presentación o fondo.
  - `data/`: Archivos JSON con información de destinos, itinerarios y orígenes.
  - `templates/`: Plantillas HTML para renderizar vistas específicas como itinerarios.

- **src/**: Carpeta principal del código fuente TypeScript.
  - `main.ts`: Punto de entrada de la aplicación. Inicializa la SPA y monta el componente principal.
  - `components/`: Contiene componentes reutilizables de la interfaz, como:
    - `Acordeon.ts`: Componente para mostrar información expandible/colapsable.
    - `Header.ts`: Cabecera de la aplicación, incluye logo y navegación.
    - `Itinerario.ts`: Componente para mostrar detalles de un itinerario.
  - `config/`: Archivos de configuración específicos de la app.
    - `config.ts`: Define parámetros globales, rutas o constantes utilizadas en la aplicación.
  - `controllers/`: Gestionan la lógica de negocio y la interacción entre vistas y servicios.
    - `ItinerarioController.ts`: Controla la lógica relacionada con los itinerarios, como carga y filtrado.
  - `core/`: Elementos centrales de la arquitectura.
    - `App.ts`: Clase principal que inicializa y gestiona el ciclo de vida de la aplicación.
    - `Router.ts`: Gestiona la navegación entre vistas dentro de la SPA.
  - `models/`: Definición de las estructuras de datos.
    - `Itinerario.ts`: Modelo para los datos de itinerarios.
    - `Origen.ts`: Modelo para los datos de orígenes.
  - `services/`: Servicios para obtención y manipulación de datos.
    - `fechasService.ts`: Funciones para gestionar fechas y calendarios.
    - `ItinerarioService.ts`: Lógica para obtener y procesar datos de itinerarios.
    - `OrigenService.ts`: Lógica para obtener y procesar datos de orígenes.
  - `views/`: Vistas que representan distintas secciones de la interfaz.
    - `DestacadoView.ts`: Vista para mostrar elementos destacados.
    - `FooterView.ts`: Pie de página de la aplicación.
    - `ItinerariosView.ts`: Vista principal para mostrar la lista de itinerarios.
    - `MenuView.ts`: Vista para el menú de navegación.

- **dist/**: Carpeta generada automáticamente tras la compilación. Contiene los archivos finales listos para producción.
- **node_modules/**: Carpeta donde se instalan todas las dependencias del proyecto gestionadas por npm/yarn. No se debe modificar manualmente.

---

Puedes pedirme que agregue más información o resúmenes sobre cualquier parte del proyecto.
