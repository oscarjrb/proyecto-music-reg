class Action {
       
   constructor(html){
       this.html = html;
	   this.agregarCancionModal = new bootstrap.Modal("#agregarCancionModal");
	   this.cancionModal = new bootstrap.Modal("#cancionModal");
	   this.songDAO = new SongDAO();
	   this.recentSongs = [];
   }
   /**
	* ChangeTheme: Select con las opciones ligth y 
	* dark para cambiar el tema del programa de color y guardalo en localStorage.
	* linea 17 hasta 47
	* @author jose.inestroza@unah.edu.hn
	* @version 0.1.1
	* @date 2025/11/06
	*  
    */
   
   getCurrentTheme(){
       let theme = this.html.dataset.bsTheme;
       return theme;
   }
   
   loadTheme(select){
	/**
	 * loadTheme: Si el tema es null en el local Storage establece el color ligth como predeterminado	
	 * @author Antony.lemus@unah.hn
	 * @version 0.1.1
	 * @date 2025/11/08 
	 */		
	
	let currentTheme = window.localStorage.getItem(Configuration.THEME.NAME);
	
			if (currentTheme === null) {
			    currentTheme = Configuration.THEME.LIGHT;
			}
			
			this.html.dataset.bsTheme = currentTheme;

			let optionNode = select.querySelector(`option[value="${currentTheme}"]`);
			optionNode.selected = true;
   }
   
   saveTheme(){
       let theme = this.html.dataset.bsTheme;

       window.localStorage.setItem(Configuration.THEME.NAME,theme);
   }
   
   changeTheme(){
       this.html.dataset.bsTheme = document.querySelector("section#cambiarTema select").value;
       this.saveTheme();
   }
   
   //Modales
   showAgregarCancionModal(){
       this.agregarCancionModal.show();
   }
   
   hideAgregarCancionModal(){
		this.agregarCancionModal.hide();
   	}
   
   showbuscarModal(){
       let modal = bootstrap.Modal.getOrCreateInstance(document.querySelector("#buscarModal"));
       modal.show();
   }
   
   showAcercaDeModal(){
       let modal = bootstrap.Modal.getOrCreateInstance(document.querySelector("#aboutModal"));
       modal.show();
   }
   
   showEstadicaModal(){
       let modal = bootstrap.Modal.getOrCreateInstance(document.querySelector("#statsModal"));
       modal.show();
   }
   
   showClearModelModal(){
       let modal = bootstrap.Modal.getOrCreateInstance(document.querySelector("#borrarModelModal"));
       modal.show();
   }
   showModalCancion(){
	let modal = new bootstrap.Modal("#cancionModal");
	           modal.show();
   }
   
   
   limpiarFormulario() {

		let container = document.querySelector('#añadirCancionForm');
		let inputs = container.querySelectorAll('input, select, textarea');

		for (let i = 0; i < inputs.length; i++) {
				let input = inputs[i];
				if (input.tagName === 'SELECT') {
						input.selectedIndex = 0;
				} else {
						input.value = ''; 
				}
		}
		window.localStorage.removeItem("musicreg-form-draft");
	}

    saveFormDraft() {
        let form = document.querySelector("#añadirCancionForm");
        let draft = {};
        let fields = form.querySelectorAll("input, select, textarea");
        for (let i = 0; i < fields.length; i++) {
            if (fields[i].id) draft[fields[i].id] = fields[i].value;
        }
        window.localStorage.setItem("musicreg-form-draft", JSON.stringify(draft));
    }

    restoreFormDraft() {
        let draft;
        try {
            draft = JSON.parse(window.localStorage.getItem("musicreg-form-draft"));
        } catch (error) {
            window.localStorage.removeItem("musicreg-form-draft");
            return;
        }
        if (!draft) return;
        let fieldIds = Object.keys(draft);
        for (let i = 0; i < fieldIds.length; i++) {
            let id = fieldIds[i];
            let field = document.getElementById(id);
            if (field) field.value = draft[id];
        }
    }

    mostrarMensajeFormulario(message, type) {
        let messageBox = document.querySelector("#formMessage");
        messageBox.textContent = message;
        messageBox.className = "alert alert-" + type;
        messageBox.classList.remove("d-none");
    }

    searchSongs() {
        let query = document.querySelector("#buscarInput").value.trim().toLocaleLowerCase();
        let results = document.querySelector("#buscarResultados");
        results.textContent = "Buscando…";
        this.songDAO.loadRecentSongs(function(songs) {
            if (document.querySelector("#buscarInput").value.trim().toLocaleLowerCase() !== query) return;
            let matchingSongs = songs.filter(function(song) {
                let text = [song.name, song.author, song.album, song.email, song.genre,
                    song.duration, song.date, song.lyrics].join(" ").toLocaleLowerCase();
                return !query || text.includes(query);
            });
            results.innerHTML = "";
            results.classList.remove("list-group");
            results.classList.add("row");
            if (matchingSongs.length === 0) {
                results.textContent = "No se encontraron canciones.";
                return;
            }
            let cards = "";
            for (let i = 0; i < matchingSongs.length; i++) {
                let song = matchingSongs[i];
                cards += `
                    <div class="col-md-4 mb-3">
                        <div class="card song-card" data-song-index="${i}">
                            <div class="card-body">
                                <h5 class="card-title">${this.escapeHtml(song.name)}</h5>
                                <p class="card-text">
                                    <strong>Artista:</strong> ${this.escapeHtml(song.author)}<br>
                                    <strong>Álbum:</strong> ${this.escapeHtml(song.album) || 'N/A'}<br>
                                    <strong>Duración:</strong> ${this.escapeHtml(song.duration)}
                                </p>
                                <small class="text-muted">Click para ver detalles</small>
                            </div>
                        </div>
                    </div>`;
            }
            results.innerHTML = cards;
            let songCards = results.querySelectorAll(".song-card");
            for (let i = 0; i < songCards.length; i++) {
                songCards[i].addEventListener("click", function() {
                    let searchModalElement = document.querySelector("#buscarModal");
                    let searchModal = bootstrap.Modal.getInstance(searchModalElement);
                    if (searchModal) {
                        searchModalElement.addEventListener("hidden.bs.modal", this.showSongDetails.bind(this, matchingSongs[i]), { once: true });
                        searchModal.hide();
                    } else {
                        this.showSongDetails(matchingSongs[i]);
                    }
                }.bind(this));
            }
        }.bind(this), true);
    }

    loadStatistics() {
        let statsContent = document.querySelector("#statsContent");
        statsContent.textContent = "Cargando estadísticas…";
        this.songDAO.loadRecentSongs(function(songs) {
            if (songs.length === 0) {
                statsContent.innerHTML = '<p class="text-center">No hay canciones registradas para mostrar estadísticas</p>';
                return;
            }
            let genreCounts = {};
            songs.forEach(function(song) {
                let genreId = song.genre;
                genreCounts[genreId] = (genreCounts[genreId] || 0) + 1;
            });
            let html = '<div class="mb-3"><h4 class="text-center"><strong>Total de canciones:</strong> ' + songs.length + '</h4></div>' +
                '<div class="mb-3"><h5 class="text-center">Distribución por Género</h5><div id="listaEstadisticaGenero" class="mt-3">';
            Object.keys(genreCounts).sort(function(a, b) { return Number(a) - Number(b); }).forEach(function(genreId) {
                let option = document.querySelector('#SelectGenero option[value="' + genreId + '"]');
                let genreName = option ? option.textContent : "Género " + genreId;
                let count = genreCounts[genreId];
                let percentage = count * 100 / songs.length;
                html += '<div class="mb-2">' + this.escapeHtml(genreName) + ': ' + count + ' (' + percentage + '%)</div>';
            }.bind(this));
            statsContent.innerHTML = html + '</div></div>';
        }.bind(this), true);
    }

    clearModel() {
        let button = document.querySelector("#confirmarBorrarButon");
        button.disabled = true;
        let request = new XMLHttpRequest();
        request.open("POST", "ClearModelServlet");
        request.addEventListener("load", function() {
            button.disabled = false;
            try {
                let result = JSON.parse(request.responseText);
                if (request.status >= 200 && request.status < 300 && result.status === "success") {
                    this.songDAO.clearRecentSongs();
                    this.hideAudioPlayer();
                    bootstrap.Modal.getInstance(document.querySelector("#borrarModelModal")).hide();
                    this.updateRecentSongs();
                } else {
                    window.alert(result.message || "No se pudo limpiar el modelo.");
                }
            } catch (error) {
                window.alert("No se pudo limpiar el modelo.");
            }
        }.bind(this));
        request.addEventListener("error", function() {
            button.disabled = false;
            window.alert("No se pudo conectar con el servidor.");
        });
        request.send();
    }

    normalizeAudioUrl(input) {
        let value = input.trim();
        let markdownLink = value.match(/^\[[^\]]*\]\((https?:\/\/[^)]+)\)$/i);
        if (markdownLink) value = markdownLink[1];
        value = value.replace(/\\([_*\[\]()])/g, "$1");
        let wikiFile = value.match(/^https?:\/\/(?:[a-z-]+\.)?wikipedia\.org\/wiki\/(?:Archivo|File):([^?#]+)$/i);
        if (wikiFile) {
            let filename = decodeURIComponent(wikiFile[1]).replace(/_/g, " ");
            value = "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(filename);
        }
        return value;
    }

    getAudioMimeType(url) {
        let extension = url.match(/\.(ogg|oga|opus|mp3|wav|m4a|aac)(?:[?#]|$)/i);
        if (!extension) return "";
        let types = { ogg: "audio/ogg", oga: "audio/ogg", opus: "audio/ogg", mp3: "audio/mpeg",
            wav: "audio/wav", m4a: "audio/mp4", aac: "audio/aac" };
        return types[extension[1].toLowerCase()];
    }
	
	processAddSongResponse(action) {
	     if (this.status >= 200 && this.status < 300) {
	             let json;
	             try { json = JSON.parse(this.responseText); }
	             catch (error) { action.mostrarMensajeFormulario("El servidor devolvió una respuesta no válida.", "danger"); return; }
	             
	             if (json.status === "success" || json.status === "true" || json.status === true) {
	                 action.hideAgregarCancionModal();
	                 action.limpiarFormulario();
	                 action.songDAO.addToRecentSongs(json.id);
	                 action.updateRecentSongs();
	                 
	             } else {
	                 action.mostrarMensajeFormulario(json.message || "No se pudo guardar la canción.", "danger");
	             }
	             
	     } else {
	         action.mostrarMensajeFormulario("No se pudo guardar la canción. Revisa los datos e inténtalo de nuevo.", "danger");
	     }
	 }

	send(submitEvent) {
	       let messageBox = document.querySelector("#formMessage");
	       messageBox.textContent = "";
	       messageBox.classList.add("d-none");
		let inputs = {
			   email: document.querySelector('#email').value,
			   authorName: document.querySelector('#autor').value,
			   songName: document.querySelector('#inputCancion').value,
			   album: document.querySelector('#inputAlbum').value,
			   genre: document.querySelector('#SelectGenero').value,
			   lyrics: document.querySelector('#inputLetra').value,
			   duration: document.querySelector('#inputDuracion').value,
		   audioURL: this.normalizeAudioUrl(document.querySelector('#inputURLAudio').value),
			   videoURL: document.querySelector('#inputURLVideo').value,
			   date: document.querySelector('#inputFecha').value
		};
	
	       let validator = new Validator();
	       let esValido = true;
	       let mensajes = [];
	
	       // Validaciones
	       if (!validator.esCorreo(inputs.email)) {
	           mensajes.push("El correo electrónico no es válido");
	           esValido = false;
	       }
	
	       if (!inputs.songName.trim()) {
	           mensajes.push("El nombre de la canción es requerido");
	           esValido = false;
	       }

           if (!inputs.authorName.trim()) {
               mensajes.push("El nombre del autor es requerido");
               esValido = false;
           }
	
	       if (!inputs.genre) {
	           mensajes.push("Debe seleccionar un género musical");
	           esValido = false;
	       }
	
	       if (!validator.ValidarDuracion(inputs.duration)) {
	           mensajes.push("La duración debe tener el formato MM:SS (ej: 03:45)");
	           esValido = false;
	       }
	
	       if (inputs.videoURL && !validator.ValidadorURLVideo(inputs.videoURL)) {
	           mensajes.push("La URL del video de YouTube no es válida");
	           esValido = false;
	       }
	
	       if (!validator.esFecha(inputs.date)) {
	           mensajes.push("La fecha no es válida");
	           esValido = false;
	       }

           if (inputs.audioURL && !validator.ValidadorURLcancion(inputs.audioURL)) {
               mensajes.push("La URL del audio no es válida. Use un enlace http o https sin espacios.");
               esValido = false;
           }
	
	       if (esValido) {
	           let xhr = new XMLHttpRequest();
	           xhr.open("POST", "AddSongServlet");
	           xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
	           xhr.addEventListener("load", this.processAddSongResponse.bind(xhr, this));
	           xhr.addEventListener("error", function() {
	               this.mostrarMensajeFormulario("No se pudo conectar con el servidor.", "danger");
	           }.bind(this));
	           
	           let params = new URLSearchParams();
	           for(let key in inputs) {
	               params.append(key, inputs[key]);
	           }
	           
	           xhr.send(params.toString());
	           
	       } else {
               this.mostrarMensajeFormulario(mensajes.join(". "), "danger");
	       }
	   }
	   
	updateRecentSongs() {
		this.songDAO.loadRecentSongs(this.displayRecentSongs.bind(this));
	}
	   
	displayRecentSongs(songs) {
	        let container = document.querySelector("#contenedorCancionesRecientes");
	        this.recentSongs = songs;
	        
	        if (songs.length === 0) {
	            container.innerHTML = '<div class="col-12 text-center"><p>No hay canciones agregadas aún.</p></div>';
	            return;
	        }
	        
	        let htmlContent = "";
	        
	        for (let i = 0; i < songs.length; i++) {
	            let song = songs[i];
	            htmlContent += `
	                <div class="col-md-4 mb-3">
	                    <div class="card song-card" data-song-index="${i}">
	                        <div class="card-body">
	                            <h5 class="card-title">${this.escapeHtml(song.name)}</h5>
	                            <p class="card-text">
	                                <strong>Artista:</strong> ${this.escapeHtml(song.author)}<br>
	                                <strong>Álbum:</strong> ${this.escapeHtml(song.album) || 'N/A'}<br>
	                                <strong>Duración:</strong> ${song.duration}
	                            </p>
	                            <small class="text-muted">Click para ver detalles</small>
	                        </div>
	                    </div>
	                </div>
	            `;
	        }
	        
	        container.innerHTML = htmlContent;
	        
	        // Agregar event listeners a las tarjetas
	        let songCards = container.querySelectorAll(".song-card");
	        for (let i = 0; i < songCards.length; i++) {
	            songCards[i].addEventListener("click", this.showSongDetails.bind(this, i));
	        }
	    }
	    
	    showSongDetails(songIndex) {
	        let song = typeof songIndex === "object" ? songIndex : this.recentSongs[songIndex];
	        if (song) {
	            
	            // Llenar el modal con los datos de la canción
	            document.querySelector("#cancionNombre").textContent = song.name || "Sin nombre";
	            document.querySelector("#cancionAlbum").textContent = song.album || 'N/A';
	            document.querySelector("#cancionAutor").textContent = song.author || "Desconocido";
	            document.querySelector("#cancionDuracion").textContent = song.duration || "00:00";
	            document.querySelector("#cancionGenero").textContent = song.genre || "No especificado";
	            document.querySelector("#cancionFecha").textContent = song.date || "No disponible";
	            document.querySelector("#cancionEmail").textContent = song.email || "No disponible";
	            
	            // Buscar la letra en los datos adicionales
	            let letraElement = document.querySelector("#cancionLetra");
	            if (song.lyrics && song.lyrics.trim()) {
	                letraElement.textContent = song.lyrics;
	            } else {
	                letraElement.textContent = "Letra no disponible";
	            }
	            
	            // Configurar video de YouTube si está disponible
	            let videoContainer = document.querySelector("#videoYT");
	            videoContainer.innerHTML = "";
	            if (song.videoUrl && song.videoUrl.trim()) {
	                let videoId = this.extractYouTubeId(song.videoUrl);
	                if (videoId) {
	                    let ratio = document.createElement("div");
	                    ratio.className = "ratio ratio-16x9";
	                    let frame = document.createElement("iframe");
	                    frame.src = "https://www.youtube.com/embed/" + videoId;
	                    frame.title = "Video de YouTube";
	                    frame.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
	                    frame.allowFullscreen = true;
	                    ratio.appendChild(frame);
	                    videoContainer.appendChild(ratio);
	                } else {
	                    videoContainer.innerHTML = "<p>URL de video no válida</p>";
	                }
	            } else {
	                videoContainer.innerHTML = "<p>No hay video disponible</p>";
	            }
	            
	            // PLAY usa el reproductor global para mantener el flujo original.
	            let playButton = document.querySelector("#playButton");
	            let audioUrl = this.normalizeAudioUrl(song.audioUrl || "");
            let validator = new Validator();
            playButton.disabled = !validator.ValidadorURLcancion(audioUrl);
	            playButton.onclick = playButton.disabled ? null : this.playSong.bind(this, song);
            this.cancionModal.show();
	        }
	    }

	    playSong(song) {
	        let audioUrl = this.normalizeAudioUrl(song.audioUrl || "");
	        let validator = new Validator();
	        if (!validator.ValidadorURLcancion(audioUrl)) {
	            window.alert("La canción no tiene una URL de audio válida.");
	            return;
	        }

	        this.cancionModal.hide();
	        let container = document.querySelector("#contenedorReproductor");
	        let audio = document.querySelector("#reproductor");
	        let source = document.querySelector("#reproductorSrc");
	        source.src = audioUrl;
	        let mimeType = this.getAudioMimeType(audioUrl);
	        if (mimeType) source.type = mimeType;
	        else source.removeAttribute("type");
	        audio.load();
	        container.hidden = false;
	        container.style.display = "block";
	        audio.onended = this.hideAudioPlayer.bind(this);
	        let playRequest = audio.play();
	        if (playRequest && playRequest.catch) {
	            playRequest.catch(this.showAudioError.bind(this));
	        }
	    }

    showAudioError() {
        window.alert("No se pudo reproducir el audio. Compruebe que el enlace apunte directamente a un archivo de audio accesible.");
    }

	    hideAudioPlayer() {
	        let container = document.querySelector("#contenedorReproductor");
	        let audio = document.querySelector("#reproductor");
	        let source = document.querySelector("#reproductorSrc");
	        audio.pause();
	        audio.onended = null;
	        source.removeAttribute("src");
	        audio.removeAttribute("src");
	        audio.load();
	        container.hidden = true;
	        container.style.display = "none";
	    }
	    
	    extractYouTubeId(url) {
	        if (!url) return '';
	        let match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})(?:[?&#/]|$)/);
	        return match ? match[1] : '';
	    }
	    
	    escapeHtml(text) {
	        if (!text) return '';
	        let div = document.createElement('div');
	        div.textContent = text;
	        return div.innerHTML;
	    }
			          
 }
       
   
