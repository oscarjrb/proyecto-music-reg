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
import java.util.List;
import java.util.LinkedList;

@WebServlet("/GetRecentSongsServlet")
public class GetRecentSongsServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
	private SongDAO songDAO;
    private SongDataDAO songDataDAO;
    
    @Override
    public void init() throws ServletException {
        this.songDAO = new SongDAO();
        this.songDataDAO = new SongDataDAO();
    }
    
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();
        
        try {
            List<SongDTO> allSongs = songDAO.getAll();
            List<SongDataDTO> allData = songDataDAO.getAll();
            boolean includeAll = "true".equalsIgnoreCase(request.getParameter("all"));
            
            // Ordenar por ID descendente (más recientes primero) y tomar máximo 9
            List<SongDTO> recentSongs = allSongs.stream()
                .sorted((s1, s2) -> Integer.compare(s2.getId(), s1.getId()))
                .filter(song -> includeAll || song.getId() > 0)
                .collect(LinkedList::new, LinkedList::add, LinkedList::addAll);
            if (!includeAll && recentSongs.size() > 9) recentSongs = recentSongs.subList(0, 9);
            
            // Crear respuesta combinada
            List<String> jsonResponse = new LinkedList<>();
            for (SongDTO song : recentSongs) {
                SongDataDTO data = allData.stream()
                    .filter(d -> d.getId() == song.getId())
                    .findFirst()
                    .orElse(new SongDataDTO());
                
                String songJson = String.format(
                	    "{\"id\":%d,\"name\":\"%s\",\"author\":\"%s\",\"album\":\"%s\",\"duration\":\"%s\",\"genre\":%d,\"audioUrl\":\"%s\",\"videoUrl\":\"%s\",\"date\":\"%s\",\"email\":\"%s\",\"lyrics\":\"%s\"}",
                	    song.getId(),
                	    escapeJson(song.getName()),
                	    escapeJson(song.getAuthor()),
                	    escapeJson(song.getAlbum()),
                	    escapeJson(song.getDuration()),
                	    song.getGenre(),
                	    escapeJson(data.getSong()),
                	    escapeJson(data.getVideo()),
                	    escapeJson(song.getDate()),
                	    escapeJson(song.getEmail()),
                	    escapeJson(data.getLyric())  // Agregar la letra
                	);
                jsonResponse.add(songJson);
            }
            
            out.print("[" + String.join(",", jsonResponse) + "]");
            
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print("{\"status\":\"error\",\"message\":\"No se pudieron cargar las canciones\"}");
        }
    }
    
    private String escapeJson(String text) {
        if (text == null) return "";
        return text.replace("\\", "\\\\")
                   .replace("\"", "\\\"")
                   .replace("\n", "\\n")
                   .replace("\r", "\\r")
                   .replace("\t", "\\t")
                   .replace("\b", "\\b")
                   .replace("\f", "\\f");
    }
}
