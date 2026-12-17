# MusicReg

MusicReg es una aplicación web Java/JSP para registrar canciones y consultar un catálogo. El proyecto utiliza Jakarta Servlets, JavaScript y Bootstrap; el backend guarda los registros en archivos CSV.

## Funciones

- Registrar canciones con responsable, autor, título, álbum, género, letra, duración, enlaces de audio y video, y fecha de publicación.
- Validar los campos en el navegador y volver a validarlos en `AddSongServlet` antes de guardarlos.
- Consultar las nueve canciones más recientes; buscar en el catálogo completo y abrir los detalles de cada canción.
- Ver estadísticas por género y reproducir enlaces directos de audio en el reproductor flotante.
- Cambiar entre tema claro y oscuro y conservar en el navegador el tema y el borrador del formulario.
- Limpiar el catálogo mediante borrado lógico: los registros quedan marcados como eliminados y sus identificadores no se reutilizan.

## Estructura principal

- `MusicReg/src/main/webapp/index.jsp`: interfaz, formularios y modales.
- `MusicReg/src/main/webapp/assets/js`: `Action.js` coordina las acciones de la interfaz; `Validator.js` valida entradas; `SongDAO.js` solicita datos al servidor y mantiene una lista local de IDs recientes; `main.js` inicializa la aplicación.
- `MusicReg/src/main/java/unah/api`: servlets para agregar canciones, cargar canciones recientes y limpiar el modelo.
- `MusicReg/src/main/java/unah/poo/dao`: DAOs de metadatos (`SongDAO`) y datos complementarios (`SongDataDAO`).
- `MusicReg/src/main/java/unah/poo/dto`: objetos de transferencia `SongDTO` y `SongDataDTO`.
- `MusicReg/src/main/java/unah/poo/configuration` y `file`: configuración y lectura/escritura de los archivos CSV.

## Ejecutar en Eclipse

1. Instala un JDK compatible con Jakarta Servlet y Apache Tomcat 10.1.
2. Importa la carpeta `MusicReg` en Eclipse como proyecto existente.
3. Configura Tomcat 10.1, agrega el proyecto e inicia el servidor.
4. Abre la URL local de la aplicación que indique Eclipse/Tomcat.

Bootstrap está incluido en `src/main/webapp/assets`; no requiere descargar recursos de JavaScript externos. La aplicación utiliza Jakarta Servlet, provisto por el contenedor Tomcat.

## Persistencia

Al guardar la primera canción, el servidor crea `data/Song.csv` para metadatos y `data/Data.csv` para letra y enlaces. La ruta `data` es relativa al directorio de trabajo desde el que se inicia Tomcat; conserva esos archivos para mantener el catálogo entre reinicios.

La interfaz muestra nueve registros recientes por defecto. La búsqueda y las estadísticas pueden solicitar el catálogo completo. `localStorage` se usa para preferencias, borrador y una lista auxiliar de IDs recientes; los datos del catálogo se guardan en los CSV del servidor. La acción **Limpiar** marca los registros como eliminados en ambos archivos.

El proyecto está organizado como aplicación web de Eclipse. Para distribuirlo, expórtalo como WAR y despliega el archivo en Tomcat 10.1.
