<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html data-bs-theme="light">
	<head>
	    <meta name="author" content="Antony Lemus - Oscar Ruiz">
	    <meta name="version" content="0.1.0">
	    <meta name="date" content="2025/11/05">
	    <meta name="description" content="Sistema de gestión musical orientado a objetos">
	    <meta charset="UTF-8">
	    <meta name="viewport" content="width=device-width, initial-scale=1.0">
	    <title>MusicReg System</title>
	    <link rel="stylesheet" href="assets/css/bootstrap.min.css">
	    <link rel="stylesheet" href="assets/css/style.css">
	</head>
	<body>
	    <!-- Reproductor flotante global -->
	    <div id="contenedorReproductor" class="reproductor mt-2" hidden>
	        <audio id="reproductor" controls>
	            <source id="reproductorSrc" src="">
	        </audio>
	    </div>
	    
	    <!-- Selector para cambiar el tema -->
	   <section id="cambiarTema" class="float-right m-3">
	       <select class="form-control">
	         <option value="light">Light</option>
	         <option value="dark">Dark</option>
	       </select>
	   </section>
	    
	   <!-- Contenedor Principal -->
	   <section class="container-fluid py-4 main-container mt-4 row">
	       
	       <!-- Header Principal -->
	       <div class="row mb-4 mx-4">
	           <div class="col-12 text-center">
	               <h1 class="display-2 text-primary">MusicReg System</h1>
	               <p class="lead">Un sistema web para registrar canciones por género, consultar sus datos, buscar en el catálogo y reproducir enlaces de audio.</p>
	           </div>
	       </div>
	       <!-- Botones de Acción Principal -->
	     <div class="row mb-5">
	         <div class="col-12 text-center">
	             <button type="button" class="btn btn-primary btn-lg mx-2" id="agregarCancionBoton">Agregar Canción</button>
	             <button type="button" class="btn btn-success btn-lg mx-2" id="buscarBoton">Buscar</button>
	             <button type="button" class="btn btn-secondary btn-lg" id="estadisticasBoton">Estadísticas</button>
	             <button type="button" class="btn btn-info btn-lg mx-2" id="acercaDeBoton">Acerca de</button>
	         </div>
	     </div>
	     
	   </section>
	   
			<!-- Sección de Canciones Recientes -->
	       <div class="row mb-4 text-center border">
	         <div class="col-12">
	           <h3 class="mb-1">Canciones recientes</h3>
	         </div>
	       </div>
	
	       <div class="pt-2 row border" id="contenedorCancionesRecientes">
	         <div class="col-12 text-center">
	           <p>No hay canciones agregadas aún.</p>
	         </div> 
	       </div>
	
	   <!-- Menú Inferior -->
		<section class="bg-dark text-center text-white py-3 site-footer">
		  <div class="container">
		    <button type="button" class="btn btn-outline-warning" id="limpiarModelBoton">Limpiar</button>
	    <button type="button" class="btn btn-info btn-lg mx-2" id="acercaDeFooter">Acerca de</button>
		  </div>
		</section>
	
	   <!-- Modal: Agregar Canción-->
	  <div class="modal fade " id="agregarCancionModal" data-bs-keyboard="false" tabindex="-1">
	       <div class="modal-dialog modal-lg">
	           <div class="modal-content">
	               <div class="modal-header">
	                   <h1 class="modal-title fs-1">Agregar Canción</h1>
	                   <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
	               </div>
	               <div class="modal-body">
	                   <section id="añadirCancionForm">
	                       <div class="mb-3">
	                           <label class="form-label">Correo del responsable</label>
	                           <input type="email" id="email"class="form-control" required>
	                       </div>
	                       
	                       <div class="mb-3">
	                           <label class="form-label">Nombre del autor</label>
	                           <input type="text" id="autor"class="form-control" required>
	                       </div>
	                       
	                       <div class="mb-3">
	                           <label class="form-label">Nombre de la canción</label>
	                           <input type="text" id="inputCancion" class="form-control" required>
	                       </div>
	                       
	                       <div class="mb-3">
	                           <label class="form-label">Álbum</label>
	                           <input type="text" id="inputAlbum" class="form-control">
	                       </div>
	                       
	                       <div class="mb-3">
	                           <label class="form-label">Género musical</label>
	                           <select class="form-select" id ="SelectGenero" required>
	                               <option value="" disabled selected>Selecciona una opción</option>
	                               <option value="1">Alternative Rock</option>
	                               <option value="2">Britpunk</option>
	                               <option value="3">College Rock</option>
	                               <option value="4">Crust Punk</option>
	                               <option value="5">Emotional Hardcore (emo / emocore)</option>
	                               <option value="6">Experimental Rock</option>
	                               <option value="7">Goth / Gothic Rock</option>
	                               <option value="8">Grunge</option>
	                               <option value="9">Hardcore Punk</option>
	                               <option value="10">Hard Rock</option>
	                               <option value="11">Indie Rock</option>
	                               <option value="12">Lo-fi</option>
	                               <option value="13">New Wave</option>
	                               <option value="14">Progressive Rock</option>
	                               <option value="15">Punk</option>
	                               <option value="16">Shoegaze</option>
	                               <option value="17">Steampunk</option>
	                               <option value="18">Acoustic Blues</option>
	                               <option value="19">African Blues</option>
	                               <option value="20">Blues Rock</option>
	                               <option value="21">Blues Shouter</option>
	                               <option value="22">British Blues</option>
	                               <option value="23">Canadian Blues</option>
	                               <option value="24">Chicago Blues</option>
	                               <option value="25">Classic Blues</option>
	                               <option value="26">Country Blues</option>
	                               <option value="27">Dark Blues</option>
	                               <option value="28">Delta Blues</option>
	                               <option value="29">Detroit Blues</option>
	                               <option value="30">Doom Blues</option>
	                               <option value="31">Electric Blues</option>
	                               <option value="32">Folk Blues</option>
	                               <option value="33">Gospel Blues</option>
	                               <option value="34">Harmonica Blues</option>
	                               <option value="35">Hill Country Blues</option>
	                               <option value="36">Hokum Blues</option>
	                               <option value="37">Jazz Blues</option>
	                               <option value="38">Jump Blues</option>
	                               <option value="39">Louisiana Blues</option>
	                               <option value="40">Memphis Blues</option>
	                               <option value="41">Modern Blues</option>
	                               <option value="42">New Orleans Blues</option>
	                               <option value="43">NY Blues</option>
	                               <option value="44">Piano Blues</option>
	                               <option value="45">Piedmont Blues</option>
	                               <option value="46">Punk Blues</option>
	                               <option value="47">Ragtime Blues</option>
	                               <option value="48">Rhythm Blues</option>
	                               <option value="49">Soul Blues</option>
	                               <option value="50">St. Louis Blues</option>
	                               <option value="51">Soul Blues</option>
	                               <option value="52">Swamp Blues</option>
	                               <option value="53">Texas Blues</option>
	                               <option value="54">West Coast Blues</option>
	                               <option value="55">Zydeco (also under 'World' genre)</option>
	                               <option value="56">Avant-Garde</option>
	                               <option value="57">Ballet</option>
	                               <option value="58">Baroque</option>
	                               <option value="59">Cantata</option>
	                               <option value="60">Chamber Music</option>
	                               <option value="61">String Quartet</option>
	                               <option value="62">Chant</option>
	                               <option value="63">Choral</option>
	                               <option value="64">Classical Crossover</option>
	                               <option value="65">Concerto</option>
	                               <option value="66">Concerto Grosso</option>
	                               <option value="67">Contemporary Classical</option>
	                               <option value="68">Early Music</option>
	                               <option value="69">Expressionist</option>
	                               <option value="70">High Classical</option>
	                               <option value="71">Punta</option>
	                               <option value="72">Mass Requiem</option>
	                               <option value="73">Medieval</option>
	                               <option value="74">Minimalism</option>
	                               <option value="75">Modern Composition</option>
	                               <option value="76">Modern Classical</option>
	                               <option value="77">Opera</option>
	                               <option value="78">Oratorio</option>
	                               <option value="79">Orchestral</option>
	                               <option value="80">Organum</option>
	                               <option value="81">Renaissance</option>
	                               <option value="82">Raspe</option>
	                               <option value="83">Romantic (later period)</option>
	                               <option value="84">Sonata</option>
	                               <option value="85">Symphonic</option>
	                               <option value="86">Symphony</option>
	                               <option value="87">Twelve-tone</option>
	                               <option value="88">Wedding Music</option>
	                           </select>
	                       </div>
	                       
	                       <div class="mb-3">
	                           <label class="form-label">Letra</label>
	                           <textarea class="form-control" id="inputLetra" rows="4"></textarea>
	                       </div>
	                       
	                       <div class="mb-3">
	                           <label class="form-label">Duración</label>
	                       <!--Se usarala la clase validator para verificar el contendo con un regex [0-9]{1,2}:[0-5][0-9]$-->
	                           <input type="text" id="inputDuracion" class="form-control" placeholder="MM:SS" required>
	                       </div>
	                       
	                       <div class="mb-3">
	                           <label class="form-label">URL del audio</label>
	                           <input type="url" id="inputURLAudio" class="form-control">
	                       </div>
	                       
	                       <div class="mb-3">
	                           <label class="form-label">URL del video (YouTube)</label>
	                           <input type="url" id="inputURLVideo" class="form-control">
	                       </div>
	                       
	                       <div class="mb-3">
	                           <label class="form-label">Fecha de publicación</label>
	                           <input type="date" id="inputFecha" class="form-control" required>
	                       </div>
	                       <div id="formMessage" class="alert d-none" role="alert"></div>
                        <button type="button" class="btn btn-primary" id="confirmarAñadirCancion">Agregar Canción</button>
					</section>
	                   
	               </div>
	               <div class="modal-footer">
	                   <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
	               </div>
	           </div>
	       </div>
	  
    </div>
	
	   <!-- buscarModal -->
	   <div class="modal fade" id="buscarModal" data-bs-keyboard="false" tabindex="-1">
	       <div class="modal-dialog">
	           <div class="modal-content">
	               <div class="modal-header">
	                   <h1 class="modal-title fs-3">Buscar Canciones</h1>
	                   <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
	               </div>
	               <div class="modal-body">
	                   <div class="mb-3">  
	                       <input type="text" class="form-control" placeholder="Buscar canción por nombre, artista, género, etc."
	                           id="buscarInput">
	                   </div>
	                   
	                   <div id="buscarResultados">
	                       <p class="text-muted text-center">Resultados...</p>
	                   </div>
	               </div>
	               <div class="modal-footer">
	                   <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
	                   <button type="button" class="btn btn-warning" id="limpiarBuscarBoton">Buscar</button>
	               </div>
	           </div>
	       </div>
	   </div>
	
	   <!-- Modal: Acerca del sistema -->
	   <div class="modal fade" id="aboutModal" data-bs-keyboard="false" tabindex="-1">
	       <div class="modal-dialog modal-dialog-scrollable anchoAcercaDeDialog">
	           <div class="modal-content anchoAcercaDeContent">
	               <div class="modal-header">
	                   <h1 class="modal-title fs-5">Acerca del sistema</h1>
	                   <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
	               </div>
	               <div class="modal-body">
	                   <div class="text-right mb-4">
	
	                       <p><strong>Autores:</strong> Antony Enrique Lemus Espinoza | Oscar Jafeth Ruiz Barahona. 
	                       <strong>Números de cuenta:</strong> 20221004211 y 20241000868. 
	                       <strong>Docente:</strong> Ing. José Inestrosa. 
	                       <strong>Asignatura:</strong> IS-410 Programación Orientada a Objetos.
	                       <strong>Sección:</strong> 1100.
	                       </p>
	                       <p>
	                           <strong>Análisis y diseño orientado a objetos:</strong> MusicReg separa la vista, el control de las interacciones y el acceso a los datos. La página principal reúne las canciones recientes y los modales para registrar, buscar y consultar canciones. Los servlets reciben las solicitudes del navegador y coordinan el guardado y la lectura de los datos.
	                      </p>
	                      <p>
	                           <strong>Clases del sistema:</strong> En Java, <code>SongDTO</code> y <code>SongDataDTO</code> transportan los datos de las canciones. <code>SongDAO</code> y <code>SongDataDAO</code> leen y guardan esos datos. En JavaScript, <code>Action</code> coordina la interfaz y <code>Validator</code> comprueba los datos ingresados.
	                      </p>
	                         <p>
	                           <strong>Modelo, vista y controlador:</strong> El modelo guarda los metadatos y el contenido multimedia por separado en archivos CSV. La vista está en <code>index.jsp</code> y usa componentes de Bootstrap. <code>Action</code> y los servlets controlan las acciones y comunican la vista con los DAO.
	                      </p>
	                      <p>
	                           <strong>Funciones:</strong> El sistema permite agregar canciones, buscar en el catálogo, consultar las nueve canciones más recientes, ver estadísticas por género y reproducir enlaces de audio. También guarda el tema elegido y el borrador del formulario en el navegador.
	                      </p>
	
	
	                   </div>
	
	               </div>
	
	               <div class="modal-footer">
	                   <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
	               </div>
	           </div>
	       </div>
	   </div>
	
	   <!-- Modal: Estadísticas -->
	   <div class="modal fade" id="statsModal" data-bs-keyboard="false" tabindex="-1">
	       <div class="modal-dialog">
	           <div class="modal-content">
	               <div class="modal-header">
	                   <h1 class="modal-title fs-5">Estadísticas</h1>
	                   <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
	               </div>
	               <div class="modal-body">
	                   <div id="statsContent">
	                       <p class="text-muted text-center">No hay datos estadísticos disponibles</p>
	                   </div>
	               </div>
	               <div class="modal-footer">
	                   <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
	               </div>
	           </div>
	       </div>
	   </div>
	   
	   <!-- Modal: Limpiar Modelo -->
	    <div class="modal fade" id="borrarModelModal" data-bs-keyboard="false" tabindex="-1">
	        <div class="modal-dialog">
	            <div class="modal-content">
	                <div class="modal-header">
	                    <h1 class="modal-title fs-5">Limpiar Modelo de Datos</h1>
	                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
	                </div>
	                <div class="modal-body">
	                    <p>¿Está seguro de que desea limpiar todos los datos del modelo?</p>
	                </div>
	                <div class="modal-footer">
	                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
	                    <button type="button" class="btn btn-danger" id="confirmarBorrarButon">Limpiar Modelo</button>
	                </div>
	            </div>
	        </div>
	    </div>
	    
	    <!-- Modal: Detalles de la canción -->
	   <div class="modal fade" id="cancionModal" data-bs-keyboard="false" tabindex="-1">
		    <div class="modal-dialog modal-lg">
		        <div class="modal-content">
		            <div class="modal-header">
		                <h2 class="modal-title fs-4">Detalles de la Canción</h2>
		                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
		            </div>
		            <div class="modal-body">
		                <div class="row">
		                    <div class="col-md-12">
		                        <div class="mb-3">
		                            <h3 id="cancionNombre" class="text-primary"></h3>
		                            <h5 id="cancionAlbum" class="text-muted"></h5>
		                        </div>
		                        
		                        <div class="row mb-3">
		                            <div class="col-md-6">
		                                <p><strong>Artista:</strong> <span id="cancionAutor"></span></p>
		                                <p><strong>Duración:</strong> <span id="cancionDuracion"></span></p>
		                                <p><strong>Género:</strong> <span id="cancionGenero"></span></p>
		                            </div>
		                            <div class="col-md-6">
	                                <p><strong>Fecha de publicación:</strong> <span id="cancionFecha"></span></p>
		                                <p><strong>Correo del responsable:</strong> <span id="cancionEmail"></span></p>
		                            </div>
		                        </div>
		                        
		                        <div class="mb-3">
		                            <h5>Letra</h5>
		                            <div class="border p-3" style="max-height: 200px; overflow-y: auto;">
		                                <p id="cancionLetra" class="mb-0" style="white-space: pre-line;"></p>
		                            </div>
		                        </div>
		                        
		                        <div class="mb-3">
		                            <h5>Audio</h5>
	                            <button type="button" id="playButton" class="btn btn-success btn-lg mt-2">Reproducir</button>
		                        </div>
		                        
		                        <div class="mb-3">
		                            <h5>Video</h5>
		                            <div id="videoYT"></div>
		                        </div>
		                    </div>
		                </div>
		            </div>
		            <div class="modal-footer">
		                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
		            </div>
		        </div>
		    </div>
		</div>
	   
    
		<script src="assets/js/Validator.js?v=20261216-3"></script>
		<script src="assets/js/SongDAO.js"></script>
		<script src="assets/js/bootstrap.bundle.min.js"></script>
		<script src="assets/js/Action.js?v=20261216-3"></script>
		<script src="assets/js/main.js?v=20261216-3"></script>
	        
	</body>
</html>
