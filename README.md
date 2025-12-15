PokéStore - Proyecto Final React

PokéStore es una aplicación de React que simula una tienda Pokémon. El proyecto combina la gestión de un carrito de compras con la captura y administración de Pokémon, utilizando diversas funcionalidades de React como Context API, hooks, rutas protegidas, CRUD de productos y más.

Este README explica cómo correr la aplicación localmente, cómo está estructurada, y cómo se implementaron algunas analogías Pokémon ↔ eCommerce para facilitar la comprensión.

---

1. Funcionalidades Principales

1. Login de Entrenador
- Cada usuario debe ingresar su **nombre de entrenador** y la contraseña `"pikachu"`.
- Al iniciar sesión, se muestra una notificación de bienvenida:  
  `¡Bienvenido, entrenador <nombre>!`
- El login habilita el acceso a todas las secciones de la aplicación.
- **Analogía:** el login es como registrarse para tener un "Centro de Captura" personal.

---

2. Home
- Muestra los botones:
  - **Agregar Pokémon** → para agregar nuevos Pokémon al catálogo (CRUD). En esta sección se pueden agregar pokémon especiales como shiny o fuera de los 151 primeros.
  - **Centro de Captura** → ver los Pokémon que capturaste (Carrito).
  - **Pokémon Especiales** → sección del CRUD con todos los Pokémon agregados.
- Filtrado por tipo de Pokémon.
- Paginación para navegar por todos los Pokémon del catálogo.
- Barra de búsqueda para filtrar por nombre.
- **Analogía:** el Home funciona como la "tienda Pokémon" donde ves todos los Pokémon disponibles para capturar.

---

3. Centro de Captura
- Muestra todos los Pokémon capturados (Carrito).
- Funciones disponibles:
  - **+ / -**: aumentar o disminuir la cantidad capturada.
  - **Liberar Pokémon**: eliminar un Pokémon del Centro de Captura.
  - **Capturar**: añadir al Centro de Captura desde el Home.
- Cada acción dispara una notificación:
  - Captura exitosa: `Pikachu añadido al Centro de Captura!`
  - Liberar Pokémon: `Pikachu liberado!`
- **Analogía:** el Centro de Captura es el carrito de compras, pero con temática Pokémon.

---

4. CRUD de Productos / Pokémon Especiales
- **Agregar Pokémon**: formulario controlado con validación.
  - Nombre obligatorio.
  - Precio mayor a 0.
  - Descripción mínima de 10 caracteres.
- **Editar y eliminar Pokémon**: en la sección "Pokémon Especiales".
- Los datos se almacenan en **MockAPI**.
- **Analogía:** el CRUD representa la administración del catálogo Pokémon.

---

5. Rutas Protegidas
- Solo los usuarios logueados pueden acceder al Home, Centro de Captura y CRUD.
- Usuarios no autenticados son redirigidos al login.

---

6. SEO y Accesibilidad
- Se utilizó **React Helmet** para modificar `<title>` y `<meta>` en cada página.
- Elementos interactivos tienen etiquetas ARIA y son accesibles desde teclado.

---

7. Estética y Estilo
- Tipografía principal: `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`.
- Tipografía especial para títulos y encabezados: `'Press Start 2P', cursive` (estilo retro/Pokémon).
- Colores por tipo de Pokémon para las tarjetas.
- Fondo en todas las páginas con imagen `background-pokedex.jpg`.
- Paginación y botones con efectos de hover.

---

### 8. Paginación y Búsqueda
- Home y Pokémon Especiales tienen paginación para dividir los Pokémon en páginas.
- Barra de búsqueda en Home para filtrar Pokémon por nombre.

---

### 9. Notificaciones
- Se usan **React Toastify** para mostrar mensajes de éxito o error.
- Ejemplos:
  - Captura exitosa.
  - Liberar Pokémon.
  - Producto agregado o eliminado.

---

## 🛠️ Instalación y Ejecución Local

1. Clonar el repositorio:
```bash
git clone https://github.com/Brah8/pokestore-react.git
