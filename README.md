# Desarrollo de la web: Qvv

## Desarrolladores:
- Marcos Calero Pelayo  (m.calero.2025@alumnos.urjc.es)   (MCalero1950)
- Mario Gastelut Chorro (m.gastelut.2025@alumnos.urjc.es) (gasmarius)
- Samuel Nieto Bautista (s.nietob.2025@alumnos.urjc.es) (SamuelN300)
- Alejandro Bodas Navidad (a.bodas.2025@alumnos.urjc.es) (Boditasssss)

## Idea principal:
  En primer lugar, vamos a explicar cuál es el significado de las siglas QVV. Estas siglas las hemos denominado como: Qué ver un viernes. El concepto nace de la idea de facilitar escoger una peli un viernes por la noche.
  Conociendo la idea principal, vamos a dar los detalles de las entidades y atributos de nuestra página web :
  1. La entidad principal: Película.
  2. La entidad secundaria: Reseña.
  3. El filtrado por género: Acción, comedias, romance, ciencia ficción, terror.
  4. Atributos para las películas:
     - Nombre (string).
     - Carátula (file).
     - Año de publicación (date).
     - Sinopsis (string).
     - Filtro de edad (string).
     - Plataformas de streaming (string).
     - Duración en minutos (number).
     - Director (string)
     - Actores (string)
     - Genero (string).
  5. Atributos reseñas:
     - Autor Reseña (string).
     - Contenido reseña (string).
     - Estrellas (string).
       
## Práctica 1:
### Capturas de la web:
1. **Página principal:**

   <img width="2558" height="1165" alt="image" src="https://github.com/user-attachments/assets/ca22bbeb-2564-4c18-9a2a-7fc1dd4c59e3" />
   <img width="2560" height="1172" alt="image" src="https://github.com/user-attachments/assets/e67b303e-3543-42a8-9350-707903bbd9fc" />
   <img width="2560" height="1163" alt="image" src="https://github.com/user-attachments/assets/7face63f-4e0a-4be4-8d9a-97fac61de197" />
2. **Página de detalle:**

   <img width="2560" height="1170" alt="image" src="https://github.com/user-attachments/assets/4ec6c1b0-5639-4f62-a48e-7e3d0ab2c560" />
   <img width="2560" height="654" alt="image" src="https://github.com/user-attachments/assets/aa6dc0c5-090d-47b1-9c55-5a54fd340448" />
3. **Página formulario:**

   <img width="2560" height="1156" alt="image" src="https://github.com/user-attachments/assets/a57c9e43-1ced-4532-be5e-523f47f7eab8" />
   <img width="2560" height="610" alt="image" src="https://github.com/user-attachments/assets/4a2da4b7-2df0-457f-876d-f0cb26cb6343" />

### Participación de los miembros:
- Mario Gastelut Chorro:
  1. Tareas realizadas:
     - Creación del documento html de la página de detalle
     - Expresar el formato equivalente a la página principal
     - Creación de los elementos de la entidad secundaria y relacionarlos con la entidad principal
     - Dar formato a los textos de la pagina de detalle
     - Crear los botones "Edit" y "Delete" para los elementos de la entidad secundaria 
     - Implementación del formulario para crear elementos de la entidad secundaria (review)
  2. 5 commits más significativos:
     - Implementación entidad secundaria: [Commit c165a268bfa32c1048a3565db7156219dbb9994d] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/c165a268bfa32c1048a3565db7156219dbb9994d)
     - Modificación del nav de la pagina de detalle: [Commit c1eb01cb825b9dcd652d68b14733895d566ab8e4] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/c1eb01cb825b9dcd652d68b14733895d566ab8e4)
     - Formato de colores CSS para la página de detalle: [Commit 230ea13410d98b1cd05de02a8724d3315b56c5d1] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/230ea13410d98b1cd05de02a8724d3315b56c5d1)
     - Adaptación atributos de la entidad principal: [Commit b07713f1d917c000aaf6f841fb66fdfcfd45f947] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/b07713f1d917c000aaf6f841fb66fdfcfd45f947)
     - Pequeños cambios de formato y texto: [Commit 8a0f0cac2804691a27f0d1b83df6f30c4fa4665c; Commit 6bab9899c5690c01ede5788257bbf83e18d61815] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/8a0f0cac2804691a27f0d1b83df6f30c4fa4665c) (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/6bab9899c5690c01ede5788257bbf83e18d61815)
   3. Ficheros en los que se ha participado:
      - secondarypage (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/startbootstrap-shop-homepage-gh-pages/secondarypage.html)
      - styles (https://github.com/CodeURJC-FW-2026-27/webapp05/tree/main/startbootstrap-shop-homepage-gh-pages/css)
      - README (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/README.md)

- Samuel Nieto Bautista:
  1. Tareas realizadas:
     - Creación del documento html del index
     - Cambios de estetica en el index.
     - Incorporacion de la entidad principal(peliculas)
     - Hiperenlaces a la pagina de detalles
     - Creacion de los botones "Crear un nuevo elemento",filtro y home.

  2. 5 commits más significativos:
     - CLASE DE HOY: [Commit 79224bf61ba1879fb65a7d690fc993739fb9df86] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/79224bf61ba1879fb65a7d690fc993739fb9df86)
     - Primeros cambios de adaptacion index: [Commit d9175ce10ccc68f12f81b2b6957604b93fa0b666] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/d9175ce10ccc68f12f81b2b6957604b93fa0b666)
     - Parte de las pelis: [Commit bf9dd76b73540ed57425a36749bbb8c1acfe0914] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/bf9dd76b73540ed57425a36749bbb8c1acfe0914)
     - Pelis completas e hiperenlaces: [Commit 9f985d9b865d160b29be1d918b44379163eb8f95] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/9f985d9b865d160b29be1d918b44379163eb8f95)
     - Boton formulario y ajuste de columnas: [Commit 14a589370c563c3aea32585eb231c8e259debda7] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/14a589370c563c3aea32585eb231c8e259debda7#diff-3514708e5cbbecf35d5173ec7fe0c5833864557b2e10347e1fdbc9c59beefac3)
     
   3. Ficheros en los que se ha participado:
      - index (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/startbootstrap-shop-homepage-gh-pages/index.html)
      - styles (https://github.com/CodeURJC-FW-2026-27/webapp05/tree/main/startbootstrap-shop-homepage-gh-pages/css)
      - README (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/README.md)
     
- Marcos Calero Pelayo:
  1. Tareas realizadas:
     - Creación del documento html de la página secundaria para el formulario 
     - Creación de la barra de búsqueda
     - Creación del formulario de la entidad principal 
     - Unificar formatos de la cabecera 
     - Cambiar el favicon de la web 
  2. 5 commits más significativos:
     - Implementación de la barra de búsqueda 886ea5bf7470ccc3ee76958ee9a3d64eb0390c31 (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/886ea5bf7470ccc3ee76958ee9a3d64eb0390c31)

     - Creación nueva página con formulario : [Commit 1a8ff3cb2d6469ab1dcbbecd6b21da8b29116ca2] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/1a8ff3cb2d6469ab1dcbbecd6b21da8b29116ca2

     - Cambios en la organización del grid de la cabecera: [Commit df87369a1bfa5849ff00297fc970b2077ba266e1] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/df87369a1bfa5849ff00297fc970b2077ba266e1

     - Validacion de atributos en el formulario de creación: [Commit 7bdf6583d4981e8910b61a5e8d02563ab507b962] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/7bdf6583d4981e8910b61a5e8d02563ab507b962

     - nuevo favicon : [Commit 1864a0216fc04271a314e0b0e81fc77b83cf9a3d] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/1864a0216fc04271a314e0b0e81fc77b83cf9a3d 

   3. Ficheros en los que se ha participado:
      - secondarypage (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/startbootstrap-shop-homepage-gh-pages/secondarypage.html)
      - index (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/startbootstrap-shop-homepage-gh-pages/index.html)
      - README (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/README.md)
      - new-item https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/startbootstrap-shop-homepage-gh-pages/secondarypage.html
        
- Alejandro Bodas Navidad:
  1. Tareas realizadas:
     - Creación del documento html de la página de detalle
     - Expresar el formato equivalente a la página principal
     - Creación de los atributos de la entidad principal
     - Creación de botón de retorno a la página principal
     - Crear los botones "Edit" y "Delete" para los elementos de la entidad principal
       
  2. 5 commits más significativos:
     - Pagina Secundaria entidad principal: [Commit 023f3bf988c624973a931c0f09af7a0e9b82a14f] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/023f3bf988c624973a931c0f09af7a0e9b82a14f)
     - Update entities in README for movie review site: [Commit 10daf920a9c3f61c73fedb04cf1254c725f3d0e9] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/10daf920a9c3f61c73fedb04cf1254c725f3d0e9)
     - Cambios Atributos: [Commit 7aea6469e1b390fac4bdd214f35518f0f7af2237] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/7aea6469e1b390fac4bdd214f35518f0f7af2237)
     - Cambios nuevos: [Commit 36bf85e4d88b4f373ef00e2a6a245a9824cb9ae9] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/36bf85e4d88b4f373ef00e2a6a245a9824cb9ae9)
     - Traduccion: [Commit 137603974448bec86ed4c33537c5486c1b40ee89] (https://github.com/CodeURJC-FW-2026-27/webapp05/commit/137603974448bec86ed4c33537c5486c1b40ee89) 
   3. Ficheros en los que se ha participado:
      - secondarypage (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/startbootstrap-shop-homepage-gh-pages/secondarypage.html)
      - index (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/startbootstrap-shop-homepage-gh-pages/index.html)
      - README (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/README.md)


## Práctica 2:

### Instrucciones de ejecución

#### Requisitos
- Node.js 18 o superior (probado con v24.21.0)
- npm (probado con v11.19.0)
- MongoDB Server [v8.0.30] en ejecución en `localhost:27017`
- Git [v2.43.0]

#### Dependencias (se instalan con `npm install`)
- express 5.1.0
- mongodb ^6.20.0
- multer ^2.5.0
- mustache-express 1.3.2
- nodemon ^3.1.14 (solo desarrollo)

### Pasos
1. Clonar el repositorio:
   git clone https://github.com/CodeURJC-FW-2026-27/webapp05.git
   cd webapp05
2. Instalar las dependencias:
   npm install
3. Comprobar que MongoDB está arrancado (en Linux: `sudo systemctl start mongod`).
4. Arrancar la aplicación:
   npm start
5. Abrir en el navegador: http://localhost:3000

Al arrancar por primera vez, la aplicación crea la base de datos `cinema`
e inserta películas y reseñas de ejemplo si las colecciones están vacías.
La carpeta `uploads` guarda las imágenes subidas y no se sube al repositorio.

### Descripción de ficheros

#### Servidor (`src/`)
- `app.js`: configura Express, el motor Mustache, los archivos estáticos y el
  procesado de formularios, y arranca el servidor en el puerto 3000.
- `router.js`: conexión a MongoDB, datos de ejemplo y todas las rutas.
  Incluye las rutas de reseñas (crear, editar, borrar), su validación y las
  funciones auxiliares. [Añadir aquí las rutas de películas que haga el resto del equipo]

#### Vistas (`views/`)
- `index.html`: página principal con el listado de películas.
- `new-item.html`: formulario de nueva película.
- `secondarypage.html`: detalle de una película con su lista de reseñas y el
  formulario para añadir una reseña.
- `review_form.html`: formulario de edición de una reseña.
- `message.html`: página de confirmación (reseña creada, editada o borrada).
- `error.html`: página de error con mensaje y botón para volver.

#### Partials (`views/partials/`)
- `header.html`: cabecera, barra de navegación y título.
- `footer.html`: pie de página y scripts.


#### Otros
- `public/`: CSS, JavaScript e imágenes estáticas.
- `.gitignore`: excluye `node_modules` y `uploads`.
         
### Video demostración
Enlace: https://youtu.be/9UnqQoXmts4
### Participación de los miembros:
- Mario Gastelut Chorro:
  1. Tareas realizadas:
     - Desarrollo funcional del formulario de reseñas(entidad secundaria), utilizando mustache-express
     - Desarrollo de la base de datos de la reseña
     - Desarrollo de la página de error y confirmación
     - Desarrollo de la página de edición de la review
     - Desarrollo del router para la reseña
  2. 5 commits más significativos:
     - Implementacion moustache review: [e03a39efd08816e352c3fbc85cf6f9caaed2b70c] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/e03a39efd08816e352c3fbc85cf6f9caaed2b70c
     - Página de mensaje de validacion: [d4a645c987697b35744e0b86bfe121b37c728610] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/d4a645c987697b35744e0b86bfe121b37c728610
     - Página de error de review: [76285f076ff6e6e76beb4d1a7f3c5e2448c21052] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/76285f076ff6e6e76beb4d1a7f3c5e2448c21052
     - Página de edición de review: [29cc805d554da8fdbb021c3235fe8612c2d0e5e5] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/29cc805d554da8fdbb021c3235fe8612c2d0e5e5
     - Agregación de la colección reviews y cambio de la ruta de las vistas a secondentity: [cac389e20d62a1a5bd00bdc0054af91b9395f97b] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/cac389e20d62a1a5bd00bdc0054af91b9395f97b
   3. Ficheros en los que se ha participado:
      - secondarypage (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/startbootstrap-shop-homepage-gh-pages/secondarypage.html)
      - app.js (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/src/app.js)
      - router.js (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/src/router.js)
      - error (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/error.html)
      - message (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/message.html)
      - review_form (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/review_form.html)
      - README (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/README.md)

- Marcos Calero Pelayo:
  1. Tareas realizadas:
     - Desarrollo funcional del formulario de películas (entidad principal), utilizando mustache-express
     - Desarrollo de la base de datos de la película
     - Desarrollo de los módulos de cabecera y pie de página
     - Desarrollo de la página de edición de la película
     - Desarrollo del router para la nueva película
     - Gestión de la subida de imágenes
    
  2. 5 commits más significativos:
     - Adaptación de página de nuevo elemento y de detalle: https://github.com/CodeURJC-FW-2026-27/webapp05/commit/9c7d4bf933e85512f441e28187cbfa6dfc9c4798
     - Creacion modulo header y footer: https://github.com/CodeURJC-FW-2026-27/webapp05/commit/55c53bc3bf47b156c185ea9e8bb78b082d5f8ddf
     - Arreglo edición de películas: https://github.com/CodeURJC-FW-2026-27/webapp05/commit/260857ecc49273a9504086da2a58733224df5911
     - Ajustes de navegación creación edición de película: https://github.com/CodeURJC-FW-2026-27/webapp05/commit/8e472033206637a9ac8a3a05615096e30e3764b1
     - Página de creación de nuevas películas:https://github.com/CodeURJC-FW-2026-27/webapp05/commit/19510f0673e84a932a3c6bcae9d1276d76ffb03f
     - Subida y mostrado de imágenes: https://github.com/CodeURJC-FW-2026-27/webapp05/commit/0d9af0dc6d46b80d862329ee0eff6eddb8cfd9a9
    
  3. Ficheros en los que se ha participado:
     - README (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/README.md)
     - router.js (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/src/router.js)
     - FOOTER (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/partials/footer.html)
     - Header  (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/partials/header.html)
     - New item (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/new-item.html)
 
 - Samuel Nieto Bautista:
  1. Tareas realizadas:
     - Desarrollo y adaptacion de la practica 1 a la practica 2
     - Dessarrollo de la pagina principal.
     - Desarrollo algunos botones y su funcionamiento
     - Desarrollo de la páginacion 
     - Desarrollo del router para la conexion de las distintas paginas ademas de las peliculas en la base de datos 
     - Mejoras en el formulario de la entidad principal
    
  2. 5 commits más significativos:
     - Transición entre practicas: [90fbb06a0385099a5fe7a17b8b5bfd9ca4c1d26a] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/90fbb06a0385099a5fe7a17b8b5bfd9ca4c1d26a
     - Desarollo de la pagina principal: [3879b61f23e9bf7e6544b48aee3f3e23e8bb55d2] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/3879b61f23e9bf7e6544b48aee3f3e23e8bb55d2
     - Arreglo de botones: [f6c8c987e96c8dc9255005481f399c89357aea90] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/f6c8c987e96c8dc9255005481f399c89357aea90
     - Paginación y ajustes de peliculas en la base de datos: [61f60a900e63544191d4d06d257f0075ce0516c6] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/61f60a900e63544191d4d06d257f0075ce0516c6
     - Retoque formulario de la entidad principal: [17bfb6ce0d205ff916355b51554020be42816a6d] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/17bfb6ce0d205ff916355b51554020be42816a6d
     
  3. Ficheros en los que se ha participado:
     - README (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/README.md)
     - router.js (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/src/router.js)
     - index (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/index.html)
     - New item (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/new-item.html)
     - style.css(https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/public/css/styles.css)
     - .gitignore(https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/.gitignore)

- Alejandro Bodas Navidad:
  1. Tareas realizadas:
     - Desarrollo funcional del botón de editar de la entidad principal.
     - Desarrollo funcional del botón borrar de la entidad principal.
     - Desarrollo funcional de la barra de búsqueda.
     - Desarrollo funcional del filtro por género.
     - Desarrollo de la entidad principal de la página secundaria.
       
    
  2. 5 commits más significativos:
     - Botón borrar de la entidad principal: [b2c0ee2be040f4fa86daf723e0c6d9000941f579] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/b2c0ee2be040f4fa86daf723e0c6d9000941f579
     - Botón editar de la entidad principal: [b2bb0aeeee8a26b0fe95247273a0b1b0d16af6fd] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/b2bb0aeeee8a26b0fe95247273a0b1b0d16af6fd
     - Filtro funcional: [b37ca1261e9e01ed79f029002630bc1639a55ee5] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/b37ca1261e9e01ed79f029002630bc1639a55ee5
     - Barra de búsqueda: [fe9895eb5123496286a8384e34b51a6b08a6043f] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/fe9895eb5123496286a8384e34b51a6b08a6043f y [c72ffbb7a3f9722e16f7838d7a11a34fd1a14110] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/c72ffbb7a3f9722e16f7838d7a11a34fd1a14110
     - Refactorización de rutas de creación/edición de películas y corrección del selector múltiple de plataformas: [555ee8dee8d1e4b3abba9fd56d82372d8f5541f0] https://github.com/CodeURJC-FW-2026-27/webapp05/commit/555ee8dee8d1e4b3abba9fd56d82372d8f5541f0
     
    
  3. Ficheros en los que se ha participado:
     - README (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/README.md)
     - router.js (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/src/router.js)
     - Header  (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/partials/header.html)
     - SecondaryPage (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/startbootstrap-shop-homepage-gh-pages/secondarypage.html)
     - Index (https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/index.html)

 ## Práctica 3:

### Instrucciones de ejecución

#### Requisitos
- Node.js 18 o superior (probado con v24.21.0)
- npm (probado con v11.19.0)
- MongoDB Server v8.0.30 en ejecución en `localhost:27017`
- Git v2.43.0

#### Dependencias (se instalan con `npm install`)
- express 5.1.0
- mongodb ^6.20.0
- multer ^2.5.0
- mustache-express 1.3.2
- nodemon ^3.1.14 (solo desarrollo)

### Pasos
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/CodeURJC-FW-2026-27/webapp05.git
   cd webapp05
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Comprobar que MongoDB está arrancado (en Linux: `sudo systemctl start mongod`).
4. Arrancar la aplicación:
   ```bash
   npm start
   ```
5. Abrir en el navegador: http://localhost:3000

Al arrancar, si no hay películas, la aplicación inserta en la base de datos `cinema` las películas y reseñas de ejemplo de `data/movies.json` y copia sus imágenes a `uploads`, carpeta que no se sube al repositorio.

### Descripción de ficheros

#### Servidor (`src/`)
- `app.js`: configura Express, Mustache, los archivos estáticos y el procesado de formularios y JSON, carga los datos de ejemplo y arranca el servidor en el puerto 3000.
- `router.js`: todas las rutas y validaciones de películas y reseñas, subida y borrado de imágenes, respuestas JSON para AJAX y comprobación de títulos duplicados.
- `database.js` (nuevo): conexión a MongoDB y colecciones.
- `load_data.js` (nuevo): inserta los datos de ejemplo si la base de datos está vacía.

#### Cliente (`public/js/`)
- `infinite_scroll.js` (nuevo): carga más películas al bajar en la página principal.
- `movie-form.js` (nuevo): validación y envío con AJAX del formulario de película, y previsualización, borrado y arrastre de la imagen.
- `reviews.js` (nuevo): creación, edición en la propia página y borrado de reseñas con AJAX.
- `delete-item.js` (nuevo): borrado de una película con confirmación.
- `dialogs.js` (nuevo): cuadros de diálogo de error y confirmación.
- `scripts.js`: script de la plantilla Bootstrap (movido a `public/js/`).

#### Vistas (`views/`)
- `index.html`: listado de películas con scroll infinito.
- `new-item.html`: formulario para crear y editar películas, con zona para la imagen.
- `secondarypage.html`: detalle de una película, sus reseñas y el formulario de reseña.
- `message.html`: página de confirmación para peticiones sin AJAX.
- `error.html`: página de error con mensaje y botón para volver.
- Se ha eliminado `review_form.html`: las reseñas se editan en el detalle.

#### Partials (`views/partials/`)
- `header.html`: cabecera, barra de navegación y título.
- `footer.html`: pie de página y scripts comunes.
- `movie_cards.html` (nuevo): tarjetas de película que usa el scroll infinito.
- `dialogs.html` (nuevo): cuadros de diálogo de Bootstrap.

#### Otros
- `data/`: películas, reseñas e imágenes de ejemplo.
- `public/css/styles.css`: estilos.
- `.gitignore`: excluye `node_modules` y `uploads`.

### Video demostración
Enlace: [(https://youtu.be/tD31goHvtH8)]

### Participación de los miembros:

- Mario Gastelut Chorro:
  1. Tareas realizadas:
     - Adaptación de las reseñas a AJAX (crear, editar y borrar)
     - Edición de reseñas en la página de detalle
     - Cambios en el router y en app.js para responder a peticiones AJAX
  2. Commits más significativos:
     - Modificaciones para AJAX en app.js y router.js: [`9f9e417`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/9f9e417c54cbb2c1955e17a83893944c2c6ab1e5)
     - Creación del script de reviews: [`123f167`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/123f167a753ffafed1c58da6368267ffcf5f761b)
     - Adaptación de la página de detalle a reseñas con AJAX: [`05e81a5`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/05e81a5e568eb381100f7c296f004038f814419b)
  3. Ficheros en los que se ha participado:
     - [`public/js/reviews.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/public/js/reviews.js)
     - [`src/router.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/src/router.js)
     - [`views/secondarypage.html`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/secondarypage.html)
     - [`src/app.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/src/app.js)

- Marcos Calero Pelayo:
  1. Tareas realizadas:
     - Validación de títulos duplicados de películas y reseñas
     - Arrastrar, previsualizar y eliminar imágenes en el formulario
     - Borrado de imágenes en el servidor
  2. Commits más significativos:
     - Evitar películas y reseñas de nombre duplicado: [`ca6cff9`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/ca6cff96331bd023b94779a912f87a927e0c1759)
     - Arrastrar, previsualizar y borrar imágenes: [`d96ea7e`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/d96ea7e0d9995dc1cc7182e5ce9a4a28e63c2a6d)
     - Cambios en el borrado de imágenes: [`a86fe45`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/a86fe45aa910bf5ee772162376b44323c6f6851e)
  3. Ficheros en los que se ha participado:
     - [`public/js/movie-form.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/public/js/movie-form.js)
     - [`src/router.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/src/router.js)
     - [`views/new-item.html`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/new-item.html)
     - [`public/js/reviews.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/public/js/reviews.js)
     - [`public/css/styles.css`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/public/css/styles.css)

- Samuel Nieto Bautista:
  1. Tareas realizadas:
     - Scroll infinito en la página principal
     - Ampliación de las películas de ejemplo
     - Separación de la conexión y la carga de datos en ficheros propios
  2. Commits más significativos:
     - Scroll infinito: [`633f2e5`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/633f2e592d328e6877d5231eee9396c2f5263c4f)
     - Adición de nuevas películas: [`857a99f`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/857a99f54d5d45f470bc772f657950bd60831b9b)
     - Corrección de la práctica 2 (datos): [`60d6716`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/60d6716ac73abcd59298d7b7ac267669d566c38b)
     - Arreglo de un detalle de CSS: [`c9b603c`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/c9b603ca8de57653a92bf7e20bfa5f0957c07854)
  3. Ficheros en los que se ha participado:
     - [`data/movies.json`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/data/movies.json)
     - [`views/index.html`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/index.html)
     - [`public/js/infinite_scroll.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/public/js/infinite_scroll.js)
     - [`src/router.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/src/router.js)
     - [`src/load_data.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/src/load_data.js)

- Alejandro Bodas Navidad:
  1. Tareas realizadas:
     - Borrado de películas con AJAX y confirmación
     - Cuadros de diálogo de Bootstrap
     - Edición de películas y validación del formulario en el cliente
  2. Commits más significativos:
     - Creación de archivos e implementación para borrar: [`508c061`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/508c061c246da220bbf8c8624c456f22271043d8)
     - Creación e implementación para editar: [`ac1318b`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/ac1318ba94d4c1b97865be340bb9c322dd90ea82)
     - Correcciones en editar: [`7a2f493`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/7a2f4931e49869ae13ed5dba2c668e4c47f98c9e)
     - Adaptación del router para borrar y editar: [`841bae9`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/841bae9ec779bb5da9e1650c6ab227f95f456801)
     - Últimos cambios en botones: [`68605e2`](https://github.com/CodeURJC-FW-2026-27/webapp05/commit/68605e2d0c84a1a24785f0753e270e272fd9e602)
  3. Ficheros en los que se ha participado:
     - [`public/js/movie-form.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/public/js/movie-form.js)
     - [`public/js/dialogs.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/public/js/dialogs.js)
     - [`public/js/delete-item.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/public/js/delete-item.js)
     - [`views/partials/dialogs.html`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/views/partials/dialogs.html)
     - [`src/router.js`](https://github.com/CodeURJC-FW-2026-27/webapp05/blob/main/src/router.js)



