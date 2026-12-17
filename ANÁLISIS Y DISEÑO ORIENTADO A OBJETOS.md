# Análisis y diseño orientado a objetos

## MusicReg

MusicReg es una aplicación web de registro y consulta de canciones. Su estructura separa la presentación JSP, la coordinación de las acciones del usuario, los endpoints Servlet y el acceso a datos CSV. El nombre actual de la aplicación es **MusicReg**.

## Arquitectura

La aplicación sigue una separación de responsabilidades inspirada en MVC:

- **Vista:** `src/main/webapp/index.jsp` presenta el catálogo reciente, formulario de registro, búsqueda, estadísticas, detalles y modales. Bootstrap proporciona los componentes de interfaz y `style.css` los estilos del proyecto.
- **Control de interfaz:** `assets/js/main.js` inicializa la aplicación y enlaza eventos. `Action.js` coordina formularios, modales, renderizado, búsqueda, estadísticas, tema y reproductor.
- **Validación del cliente:** `Validator.js` contiene verificaciones reutilizables de los datos ingresados.
- **Controladores del servidor:** los servlets reciben peticiones HTTP y coordinan las operaciones con los DAOs.
- **Modelo y persistencia:** `SongDTO` y `SongDataDTO` representan los datos; `SongDAO` y `SongDataDAO` leen y escriben los CSV.

## Clases y responsabilidades

### JavaScript

- **`Action`** organiza la interacción de la interfaz y las solicitudes asíncronas al servidor. También actualiza las vistas de canciones, búsqueda y estadísticas, y gestiona el reproductor.
- **`Validator`** comprueba los campos del formulario antes de enviarlos.
- **`SongDAO`** mantiene una lista auxiliar de hasta nueve IDs recientes en `localStorage` y consulta `GetRecentSongsServlet` por medio de `XMLHttpRequest`. No es el almacenamiento principal del catálogo.
- **`main.js`** crea/inicializa los componentes de la interfaz y registra sus eventos.

### Java

- **`AddSongServlet`** (`/AddSongServlet`) recibe el registro por POST, comprueba campos requeridos y formatos, obtiene un ID nuevo y solicita el guardado a los dos DAOs. Devuelve una respuesta JSON.
- **`GetRecentSongsServlet`** (`/GetRecentSongsServlet`) combina metadatos y datos complementarios en una respuesta JSON. Por defecto devuelve hasta nueve canciones; con `?all=true` solicita el catálogo completo.
- **`ClearModelServlet`** (`/ClearModelServlet`) ejecuta el borrado lógico del catálogo. Si falla la operación, intenta restaurar el contenido previo de los archivos.
- **`SongDTO`** contiene ID, correo, autor, título, álbum, género, duración, fecha y estado de eliminación.
- **`SongDataDTO`** contiene ID, letra, enlace de audio, enlace de video y estado de eliminación.
- **`SongDAO`** y **`SongDataDAO`** traducen entre DTO y registros CSV, asignan IDs (a través de `SongDAO`) y filtran los elementos eliminados.
- **`Configuration`** define rutas, nombres de archivo y columnas CSV, y serializa/parsea campos con comas, barras invertidas y saltos de línea.
- **`FileManager`** y `FileManagerResponse` encapsulan operaciones de archivos y su resultado.

## Persistencia y modelo

El catálogo se divide en dos archivos dentro de `data/`:

- `Song.csv`: metadatos de cada canción y una marca de eliminación.
- `Data.csv`: letra, enlaces de audio y video, y una marca de eliminación.

Ambos archivos relacionan sus filas mediante el ID de la canción. Los DAOs presentan solo registros activos en las consultas normales. Al limpiar el modelo se marcan los registros como eliminados; se conservan sus filas y el cálculo del siguiente ID considera también los eliminados, por lo que no se reutilizan IDs.

El navegador conserva el tema elegido, el borrador del formulario y una lista auxiliar de IDs recientes en `localStorage`. Los datos completos se leen y escriben en el servidor, en CSV.

## Flujo de registro

1. El usuario completa el formulario de `index.jsp`.
2. `Action` solicita a `Validator` que revise las entradas.
3. El navegador envía la petición a `AddSongServlet` mediante `XMLHttpRequest`.
4. El servlet aplica validaciones de servidor, crea `SongDTO` y `SongDataDTO`, y los guarda mediante `SongDAO` y `SongDataDAO`.
5. El servlet devuelve JSON con el resultado; la interfaz informa al usuario y actualiza las canciones visibles.

## Flujo de consulta y otras funciones

- Al iniciar, `SongDAO.js` pide las canciones recientes a `GetRecentSongsServlet`.
- La búsqueda solicita el catálogo completo y filtra coincidencias para presentar resultados.
- Las estadísticas resumen las canciones por género a partir de los datos cargados.
- Al seleccionar una canción, la interfaz muestra sus detalles; si tiene enlace de audio, lo asigna al reproductor flotante.
- La limpieza solicita confirmación en la interfaz y envía POST a `ClearModelServlet`.

## Patrones y conceptos

- **DAO:** aísla a los servlets de los detalles de lectura y escritura CSV.
- **DTO:** transporta los datos entre los servlets y los DAOs en objetos con responsabilidades de datos.
- **MVC / separación de responsabilidades:** JSP y JavaScript presentan y coordinan la interacción; servlets procesan peticiones; DTO y DAO representan y persisten el modelo.