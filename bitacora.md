# BITÁCORA DE DESARROLLO
## Proyecto: Flor de Amatista

### 1. Descripción del proyecto

Flor de Amatista es una plataforma web orientada a la moda circular. Su objetivo es facilitar la reutilización de prendas de vestir mediante un catálogo, la recepción de donaciones y herramientas de administración.

Durante el desarrollo se trabajó en la estructura, el diseño visual, la navegación y las funcionalidades necesarias para construir una plataforma organizada y fácil de utilizar.

### 2. Desarrollo del proyecto

**Etapa 1. Organización y planificación**

- Se definió el propósito de la plataforma.
- Se identificaron las páginas y funcionalidades necesarias.
- Se organizó el proyecto mediante carpetas para HTML, CSS, JavaScript e imágenes.
- Se estableció una identidad visual basada en tonos fucsias, rosados, morados y azules claros.

**Etapa 2. Construcción de las páginas**

Se desarrollaron las diferentes secciones del sitio:

- Página de inicio con presentación de la marca y sus principales accesos.
- Catálogo para mostrar las prendas disponibles.
- Página de información sobre la marca y su propósito.
- Página para recibir donaciones de prendas.
- Inicio de sesión para el acceso administrativo.
- Secciones destinadas a las funciones de administración.

Se utilizaron etiquetas HTML para organizar el contenido y mantener una estructura clara.

**Etapa 3. Diseño y estilos**

- Se desarrollaron hojas de estilo CSS independientes para las páginas.
- Se definieron colores, tipografías, fondos, botones y tarjetas.
- Se trabajó en la presentación de las imágenes y los elementos visuales.
- Se unificaron los estilos de la barra de navegación y el pie de página para conservar la identidad visual entre las diferentes páginas.
- Se incorporaron utilidades de Tailwind CSS y Bootstrap.

**Etapa 4. Funcionalidades con JavaScript**

Se agregaron funcionalidades para mejorar la interacción con la plataforma:

- Búsqueda de prendas.
- Filtros por categoría, talla, estado y precio.
- Ordenamiento de los productos.
- Paginación del catálogo.
- Carrusel dinámico de anuncios.
- Apertura y cierre de formularios modales.
- Validación de los datos ingresados en los formularios.
- Registro de donaciones y programación de entregas.
- Gestión de sesiones para el acceso administrativo.

También se utilizaron mensajes y alertas con SweetAlert2 y animaciones mediante Animate.css.

**Etapa 5. Integración con la API**

Se integró JSON Server para gestionar la información del proyecto mediante una API REST.

Se trabajó con los siguientes recursos:

- `/prendas`: consulta de las prendas disponibles.
- `/anuncios`: consulta de los anuncios publicados.
- `/donaciones`: registro de las donaciones.

Se utilizó Fetch API para realizar las solicitudes desde JavaScript, consultar información y enviar datos al servidor.

**Etapa 6. Acceso y administración**

Se trabajó en la gestión de sesiones y el acceso administrativo.

- Se implementó la consulta y almacenamiento del usuario activo mediante `sessionStorage`.
- Se desarrolló el acceso mediante un formulario de inicio de sesión.
- Se incorporó el botón de acceso administrativo en la navegación principal.
- Se trabajaron funcionalidades para administrar información y gestionar entregas.

**Etapa 7. Unificación visual**

Se revisaron las páginas para mantener una presentación coherente.

- Se igualó la estructura visual de la barra de navegación.
- Se unificaron los enlaces y sus rutas.
- Se ajustó el pie de página para conservar la misma distribución.
- Se revisaron las rutas relativas de imágenes, estilos y páginas.
- Se conservaron los elementos propios de cada sección.

### 3. Herramientas y tecnologías

Durante el desarrollo se utilizaron:

- HTML5.
- CSS3.
- JavaScript.
- Tailwind CSS.
- Bootstrap 5.
- Bootstrap Icons.
- Animate.css.
- SweetAlert2.
- JSON Server.
- Fetch API.
- Visual Studio Code.
- Live Server.

### 4. Dificultades y soluciones

**Organización de los estilos:** se presentaron diferencias visuales entre las páginas. Se trabajó en la unificación de la navegación, el encabezado y el pie de página.

**Rutas de archivos:** al distribuir las páginas en diferentes carpetas fue necesario ajustar las rutas relativas de las imágenes, hojas de estilo y enlaces de navegación.

**Integración de formularios:** se revisó el manejo de los eventos de envío para evitar procesar una misma solicitud más de una vez.

**Conexión con la API:** se configuraron las solicitudes mediante Fetch API para consultar y registrar información en JSON Server.

**Interactividad:** se incorporaron controles, validaciones, mensajes de confirmación y animaciones para mejorar la experiencia de uso.

### 5. Estado actual

Se cuenta con la estructura principal del sitio, las páginas desarrolladas, la identidad visual, las funcionalidades JavaScript y la integración con los recursos de la API.

La navegación principal y el pie de página se han unificado para mantener consistencia entre las secciones.

### 6. Actividades pendientes

- Adaptar la navegación para dispositivos móviles.
- Ajustar las tarjetas, imágenes, formularios y secciones para diferentes tamaños de pantalla.
- Revisar la visualización en celulares, tabletas y computadores.
- Realizar pruebas generales de navegación y funcionamiento.
- Corregir posibles desbordamientos y problemas de distribución en pantallas pequeñas.

### 7. Conclusión

El desarrollo de Flor de Amatista permitió integrar conocimientos de HTML, CSS y JavaScript en la construcción de una plataforma web con diferentes secciones y funcionalidades.

Además, se trabajó con herramientas externas y una API para gestionar información, fortaleciendo la organización del código, la interacción con el usuario y la conexión entre el frontend y el backend.

El siguiente paso consiste en completar la adaptación responsive y realizar las pruebas finales para garantizar una experiencia adecuada en los diferentes dispositivos.