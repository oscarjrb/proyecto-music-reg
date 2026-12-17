package unah.api;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import unah.poo.dao.SongDAO;
import unah.poo.dao.SongDataDAO;
import unah.poo.dto.SongDTO;
import unah.poo.dto.SongDataDTO;

import java.io.IOException;
import java.io.PrintWriter;

@WebServlet("/AddSongServlet")
public class AddSongServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
	private SongDAO songDAO;
    private SongDataDAO songDataDAO;
    
    @Override
    public void init() throws ServletException {
        this.songDAO = new SongDAO();
        this.songDataDAO = new SongDataDAO();
    }
    
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();
        
        try {
            // Validar parámetros requeridos
            String[] requiredParams = {"email", "authorName", "songName", "genre", "duration", "date"};
            for (String param : requiredParams) {
                if (request.getParameter(param) == null || request.getParameter(param).trim().isEmpty()) {
                    out.print("{\"status\":\"error\",\"message\":\"El campo " + param + " es requerido\"}");
                    return;
                }
            }
            
            // Obtener parámetros
            String email = request.getParameter("email").trim();
            String author = request.getParameter("authorName").trim();
            String songName = request.getParameter("songName").trim();
            String album = request.getParameter("album") != null ? request.getParameter("album").trim() : "";
            int genre = Integer.parseInt(request.getParameter("genre"));
            String lyrics = request.getParameter("lyrics") != null ? request.getParameter("lyrics").trim() : "";
            String duration = request.getParameter("duration").trim();
            String audioURL = request.getParameter("audioURL") != null ? request.getParameter("audioURL").trim() : "";
            String videoURL = request.getParameter("videoURL") != null ? request.getParameter("videoURL").trim() : "";
            String date = request.getParameter("date").trim();

            if (!email.matches("^[\\w._%+-]+@[\\w.-]+\\.[A-Za-z]{2,}$")) {
                writeError(out, "El correo electrónico no es válido"); return;
            }
            if (author.isEmpty() || songName.isEmpty()) {
                writeError(out, "El autor y el nombre de la canción son requeridos"); return;
            }
            if (!duration.matches("^(0?[0-9]|[1-5][0-9]):[0-5][0-9]$")) {
                writeError(out, "La duración debe tener el formato MM:SS"); return;
            }
            if (!date.matches("^\\d{4}-\\d{2}-\\d{2}$")) {
                writeError(out, "La fecha debe tener el formato AAAA-MM-DD"); return;
            }
            if (genre < 1 || genre > 88) {
                writeError(out, "Debe seleccionar un género válido"); return;
            }
            if (!videoURL.isEmpty() && !videoURL.matches("^(https?://)?(www\\.|m\\.)?(youtube\\.com/watch\\?v=|youtu\\.be/)?[\\w\\-]{11}(\\S+)?$")) {
                writeError(out, "La URL del video de YouTube no es válida"); return;
            }
            if (!audioURL.isEmpty() && !audioURL.matches("^https?://\\S+$")) {
                writeError(out, "La URL del audio debe ser un enlace http o https"); return;
            }
            
            // Generar siguiente ID
            int nextId = songDAO.getNextId();
            
            // Crear y guardar SongDTO
            SongDTO song = new SongDTO();
            song.setId(nextId);
            song.setEmail(email);
            song.setAuthor(author);
            song.setName(songName);
            song.setAlbum(album);
            song.setGenre(genre);
            song.setDuration(duration);
            song.setDate(date);
            
            boolean songSaved = songDAO.save(song);
            
            // Crear y guardar SongDataDTO
            SongDataDTO songData = new SongDataDTO();
            songData.setId(nextId);
            songData.setLyric(lyrics);
            songData.setSong(audioURL);
            songData.setVideo(videoURL);
            
            boolean dataSaved = songSaved && songDataDAO.save(songData);
            
            if (songSaved && dataSaved) {
                out.print("{\"status\":\"success\",\"message\":\"Canción agregada correctamente\",\"id\":" + nextId + "}");
            } else {
                out.print("{\"status\":\"error\",\"message\":\"Error al guardar la canción en el modelo de datos\"}");
            }
            
        } catch (NumberFormatException e) {
            writeError(out, "El género debe ser un número válido");
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            writeError(out, "Error en el servidor al guardar la canción");
        }
    }

    private void writeError(PrintWriter out, String message) {
        String safeMessage = message.replace("\\", "\\\\").replace("\"", "\\\"");
        out.print("{\"status\":\"error\",\"message\":\"" + safeMessage + "\"}");
    }
}
