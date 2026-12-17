package unah.poo.dao;

import unah.poo.configuration.Configuration;
import unah.poo.dto.SongDataDTO;
import unah.poo.file.FileManager;
import unah.poo.file.FileManagerResponse;

import java.util.LinkedList;
import java.util.List;

public class SongDataDAO {
    private FileManager fileManager;
    private String dataModelPath;
    
    public SongDataDAO() {
        this.fileManager = new FileManager();
        this.dataModelPath = Configuration.MODEL_DIR + "/" + Configuration.DATA_MODEL_FILE;
    }
    
    public List<SongDataDTO> getAll() {
        List<SongDataDTO> dataList = new LinkedList<>();
        for (SongDataDTO data : getAllIncludingDeleted()) {
            if (!data.isDeleted()) {
                dataList.add(data);
            }
        }
        return dataList;
    }

    private List<SongDataDTO> getAllIncludingDeleted() {
        List<SongDataDTO> dataList = new LinkedList<>();
        FileManagerResponse response = fileManager.readLines(dataModelPath);
        if (response.getStatus()) {
            List<String> lines = response.getLines();
            for (String line : lines) {
                List<String> parts = Configuration.parseCsvLine(line);
                if (parts.size() >= 4) {
                    SongDataDTO data = new SongDataDTO();
                    data.setId(Integer.parseInt(parts.get(Configuration.CSV_DATA_COLUMN_ID)));
                    data.setLyric(parts.get(Configuration.CSV_DATA_COLUMN_LYRIC));
                    data.setSong(parts.get(Configuration.CSV_DATA_COLUMN_SONG));
                    data.setVideo(parts.get(Configuration.CSV_DATA_COLUMN_VIDEO));
                    
                    if (parts.size() > 4) {
                        data.setDeleted(Boolean.parseBoolean(parts.get(Configuration.CSV_DATA_COLUMN_DELETED)));
                    }
                    
                    dataList.add(data);
                }
            }
        }
        
        return dataList;
    }
    
    public boolean save(SongDataDTO data) {
        List<SongDataDTO> allData = getAll();
        allData.add(data);
        
        return saveAll(allData);
    }
    
    public boolean saveAll(List<SongDataDTO> dataList) {
        List<String> lines = new LinkedList<>();
        
        for (SongDataDTO data : dataList) {
            String line = Configuration.formatCsvLine(
                String.valueOf(data.getId()),
                data.getLyric(),
                data.getSong(),
                data.getVideo(),
                String.valueOf(data.isDeleted())
            );
            lines.add(line);
        }
        
        FileManagerResponse response = fileManager.writeLines(dataModelPath, lines, false);
        return response.getStatus();
    }
    
    public boolean softDelete(int id) {
        List<SongDataDTO> dataList = getAllIncludingDeleted();
        for (SongDataDTO data : dataList) {
            if (data.getId() == id) {
                data.setDeleted(true);
                break;
            }
        }
        return saveAll(dataList);
    }

    public boolean softDeleteAll() {
        List<SongDataDTO> dataList = getAllIncludingDeleted();
        for (SongDataDTO data : dataList) {
            data.setDeleted(true);
        }
        return saveAll(dataList);
    }
}
