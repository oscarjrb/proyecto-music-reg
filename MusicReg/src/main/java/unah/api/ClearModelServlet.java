package unah.api;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import unah.poo.configuration.Configuration;
import unah.poo.dao.SongDAO;
import unah.poo.dao.SongDataDAO;
import unah.poo.file.FileManager;
import unah.poo.file.FileManagerResponse;

import java.io.IOException;
import java.io.PrintWriter;

@WebServlet("/ClearModelServlet")
public class ClearModelServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private FileManager fileManager;
    private SongDAO songDAO;
    private SongDataDAO songDataDAO;

    @Override
    public void init() throws ServletException {
        fileManager = new FileManager();
        songDAO = new SongDAO();
        songDataDAO = new SongDataDAO();
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        PrintWriter out = response.getWriter();

        try {
            String songsPath = Configuration.MODEL_DIR + "/" + Configuration.SONG_MODEL_FILE;
            String dataPath = Configuration.MODEL_DIR + "/" + Configuration.DATA_MODEL_FILE;
            FileManagerResponse oldSongs = fileManager.readLines(songsPath);
            FileManagerResponse oldData = fileManager.readLines(dataPath);
            if (!oldSongs.getStatus() || !oldData.getStatus()) {
                response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
                out.print("{\"status\":\"error\",\"message\":\"No se pudieron leer los archivos de datos\"}");
                return;
            }

            boolean dataResult = songDataDAO.softDeleteAll();
            boolean songsResult = dataResult && songDAO.softDeleteAll();
            if (songsResult) {
                out.print("{\"status\":\"success\",\"message\":\"Modelo limpiado correctamente\"}");
                return;
            }

            fileManager.writeLines(dataPath, oldData.getLines(), false);
            fileManager.writeLines(songsPath, oldSongs.getLines(), false);
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print("{\"status\":\"error\",\"message\":\"No se pudieron limpiar los archivos de datos\"}");
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print("{\"status\":\"error\",\"message\":\"Error al limpiar el modelo\"}");
        }
    }
}
