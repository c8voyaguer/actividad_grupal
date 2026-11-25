# 💜 Flor de Amatista

**Moda circular con propósito**

Flor de Amatista es una plataforma web enfocada en la moda circular, que busca promover la reutilización de prendas de vestir mediante la publicación de ropa disponible, la recepción de donaciones y la gestión administrativa.

El proyecto busca conectar a las personas con una alternativa de consumo más responsable, facilitando el acceso a prendas y fomentando una comunidad comprometida con la reutilización.

## 🌸 Características principales

- **Página de inicio:** presentación de la marca, su propósito y acceso a las principales secciones.
- **Catálogo:** visualización de prendas disponibles.
- **Filtros y búsqueda:** permite buscar prendas y filtrarlas por categoría, talla, estado y precio.
- **Ordenamiento:** organización de los productos según los criterios disponibles.
- **Paginación:** distribución de los productos en diferentes páginas.
- **Anuncios:** carrusel dinámico para mostrar información y publicaciones destacadas.
- **Donaciones:** formulario para registrar prendas que las personas desean donar.
- **¿Quiénes somos?:** información sobre la identidad, misión y propósito de Flor de Amatista.
- **Acceso administrativo:** inicio de sesión para acceder a las funcionalidades de administración.
- **Gestión de entregas:** formulario para programar y registrar entregas de donaciones.

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de las páginas. |
| CSS3 | Diseño y estilos personalizados. |
| JavaScript | Funcionalidad e interacción del sitio. |
| Tailwind CSS | Utilidades para el diseño de interfaces. |
| Bootstrap 5 | Componentes y herramientas de diseño. |
| Bootstrap Icons | Iconografía. |
| Animate.css | Animaciones de elementos. |
| SweetAlert2 | Alertas y mensajes interactivos. |
| JSON Server | API REST para gestionar los datos. |
| Fetch API | Comunicación con la API. |

## 🎨 Identidad visual

El diseño utiliza una combinación de tonos rosados, fucsias, morados y azules claros para transmitir una identidad visual delicada y relacionada con el nombre de la marca.

Colores principales:

- Fucsia: `#E13ED7`
- Rosa: `#E074CB`
- Vino: `#C4005E`
- Azul: `#72CCE0`
- Fondo: `#d2f3fc`
- Blanco: `#FFFFFF`

## 📂 Organización del proyecto

```text
actividad_grupal/
│
├── css/
│  └── Archivos CSS del proyecto
│
├── img/
│   └── Imágenes y recursos visuales
│
├── js/
│   └── Archivos JavaScript del proyecto
│
├── node_modules/
│   └── Dependencias instaladas con npm
│
├── paginas/
│   └── Páginas HTML del proyecto
│
├── bitacora.md
├── db.json
├── index.html
├── package-lock.json
├── package.json
└── README.md
```

📁 Descripción de carpetas y archivos

css/: contiene las hojas de estilo correspondientes a las diferentes secciones del sitio.

img/: almacena las imágenes y recursos gráficos utilizados.

js/: contiene los archivos JavaScript encargados de las funcionalidades.

node_modules/: almacena las dependencias instaladas mediante npm.

paginas/: contiene las páginas secundarias del sitio web.

bitacora.md: registra el proceso de desarrollo, las actividades realizadas y los avances del proyecto.

db.json: almacena los datos utilizados por JSON Server.

index.html: página principal de Flor de Amatista.

package.json: contiene la configuración del proyecto y sus dependencias.

package-lock.json: registra las versiones exactas de las dependencias instaladas.

README.md: documento con la descripción, tecnologías, estructura e instrucciones del proyecto.

## ⚙️ Instalación y ejecución

1. Clonar o descargar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Iniciar el servidor de la API JSON Server en el puerto `3000`.
4. Abrir el proyecto mediante Live Server.
5. Ingresar desde `index.html`.

### Endpoints utilizados

La aplicación se comunica con los siguientes recursos:

```text
http://localhost:3000/prendas
http://localhost:3000/anuncios
http://localhost:3000/donaciones
```

Es necesario mantener activa la API para que las operaciones de consulta y registro de información funcionen correctamente.

## 🚀 Estado del proyecto

El proyecto cuenta con la estructura de sus páginas, identidad visual, funcionalidades principales e integración con la API.

**Pendiente:** finalizar los ajustes de diseño responsive para garantizar una correcta visualización en celulares, tabletas y computadores.

## 💜 Propósito

Flor de Amatista busca demostrar que la moda puede tener una segunda oportunidad. Cada prenda reutilizada representa una forma de reducir el desperdicio y construir hábitos de consumo más conscientes.