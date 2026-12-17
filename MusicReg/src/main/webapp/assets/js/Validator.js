class Validator{
	
 /**
 * 	Validator: Diferentes Validaciones para saber si los datos ingresados en campos son correctos	 
 * @author Antony.lemus@unah.hn
 * @version 0.1.0 @date 2025/11/08 
 * 
 * 
 */  
	esNombreAutor(text){
		if (`${text}`.trim().match(/^[A-ZÁÉÍÓÚÜÑ][a-záéíóúüñ]+(?:\s[A-ZÁÉÍÓÚÜÑ][a-záéíóúüñ]+)*$/)){
			return true;
		}
		return false;
	}
	
	esNombreAlbum(text){
			if (`${text}`.trim().match(/^[a-zA-Z0-9 ,.!?:;'"\-()&\/]{1,300}$/)){
				return true;
			}
			return false;
	}
	
	esCorreo(text){
		if (`${text}`.trim().match(/^[\w._%+-]+@[\w.-]+\.[A-Za-z]{2,}$/)){
			return true;
		}
		return false;
	}

	esFecha(text){
		if (`${text}`.trim().match(/^\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}$/)){
			return true;
		}
		return false;
	}

	ValidarDuracion(text){
		if (`${text}`.trim().match(/^(0?[0-9]|[1-5][0-9]):[0-5][0-9]$/)){
			return true;
		}
		return false;
	}
	ValidarLetra(text){
			if (`${text}`.trim().match(/^[a-zA-Z0-9 ,.!?:;'"\-()&\/\n]{1,1000}$/)){
				return true;
			}
			return false;
		}
	ValidadorURLcancion(text){
		let url = `${text}`.trim();
		if (url.match(/^https?:\/\/[a-z0-9.-]+(?::\d+)?(?:[/?#][^\s]*)?$/i)){
			return true;
		}
		return false;
	}

	ValidadorURLVideo(text){
		if (`${text}`.trim().match(/^(https?:\/\/)?(www\.|m\.)?(youtube\.com\/watch\?v=|youtu\.be\/)?[\w\-]{11}(\S+)?$/)){
			return true;
		}
		return false;
	}
}
