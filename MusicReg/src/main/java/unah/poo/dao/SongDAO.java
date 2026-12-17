package unah.poo.dao;

import unah.poo.configuration.Configuration;
import unah.poo.dto.SongDTO;
import unah.poo.file.FileManager;
import unah.poo.file.FileManagerResponse;

import java.util.LinkedList;
import java.util.List;

public class SongDAO {
    private FileManager fileManager;
    private String songModelPath;
    
    public SongDAO() {
        this.fileManager = new FileManager();
        this.songModelPath = Configuration.MODEL_DIR + "/" + Configuration.SONG_MODEL_FILE;
    }
    
    public List<SongDTO> getAll() {
        List<SongDTO> songs = new LinkedList<>();
        for (SongDTO song : getAllIncludingDeleted()) {
            if (!song.isDeleted()) {
                songs.add(song);
            }
        }
        return songs;
    }

    private List<SongDTO> getAllIncludingDeleted() {
        List<SongDTO> songs = new LinkedList<>();
        FileManagerResponse response = fileManager.readLines(songModelPath);
        if (response.getStatus()) {
            List<String> lines = response.getLines();
            for (String line : lines) {
                List<String> parts = Configuration.parseCsvLine(line);
                if (parts.size() >= 8) {
                    SongDTO song = new SongDTO();
                    song.setId(Integer.parseInt(parts.get(Configuration.CSV_COLUMN_ID)));
                    song.setEmail(parts.get(Configuration.CSV_COLUMN_EMAIL));
                    song.setAuthor(parts.get(Configuration.CSV_COLUMN_AUTHOR));
                    song.setName(parts.get(Configuration.CSV_COLUMN_NAME));
                    song.setAlbum(parts.get(Configuration.CSV_COLUMN_ALBUM));
                    song.setGenre(Integer.parseInt(parts.get(Configuration.CSV_COLUMN_GENRE)));
                    song.setDuration(parts.get(Configuration.CSV_COLUMN_DURATION));
                    song.setDate(parts.get(Configuration.CSV_COLUMN_DATE));
                    
                    if (parts.size() > 8) {
                        song.setDeleted(Boolean.parseBoolean(parts.get(Configuration.CSV_COLUMN_DELETED)));
                    }
                    
                    songs.add(song);
                }
            }
        }
        
        return songs;
    }
    
    public int getNextId() {
        List<SongDTO> songs = getAllIncludingDeleted();
        int maxId = 0;
        for (SongDTO song : songs) {
            if (song.getId() > maxId) {
                maxId = song.getId();
            }
        }
        return maxId + 1;
    }
    
    public boolean save(SongDTO song) {
        List<SongDTO> allSongs = getAll();
        allSongs.add(song);
        
        return saveAll(allSongs);
    }
    
    public boolean saveAll(List<SongDTO> songs) {
        List<String> lines = new LinkedList<>();
        
        for (SongDTO song : songs) {
            String line = Configuration.formatCsvLine(
                String.valueOf(song.getId()),
                song.getEmail(),
                song.getAuthor(),
                song.getName(),
                song.getAlbum(),
                String.valueOf(song.getGenre()),
                song.getDuration(),
                song.getDate(),
                String.valueOf(song.isDeleted())
            );
            lines.add(line);
        }
        
        FileManagerResponse response = fileManager.writeLines(songModelPath, lines, false);
        return response.getStatus();
    }
    
    public boolean softDelete(int id) {
        List<SongDTO> songs = getAllIncludingDeleted();
        for (SongDTO song : songs) {
            if (song.getId() == id) {
                song.setDeleted(true);
                break;
            }
        }
        return saveAll(songs);
    }

    public boolean softDeleteAll() {
        List<SongDTO> songs = getAllIncludingDeleted();
        for (SongDTO song : songs) {
            song.setDeleted(true);
        }
        return saveAll(songs);
    }
}
