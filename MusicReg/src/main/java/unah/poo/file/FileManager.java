package unah.poo.file;

import java.io.*;
import java.nio.file.*;
import java.util.LinkedList;
import java.util.List;

public class FileManager {
    
    public FileManagerResponse readLines(String fileName) {
        FileManagerResponse response = new FileManagerResponse();
        List<String> lines = new LinkedList<>();
        
        try {
            Path filePath = Paths.get(fileName);
            if (Files.exists(filePath)) {
                lines = Files.readAllLines(filePath);
                response.setStatus(true);
                response.setLines(lines);
            } else {
                response.setStatus(true); // File doesn't exist is not an error
                response.setLines(lines);
            }
        } catch (IOException e) {
            response.setStatus(false);
            response.setMessage("Error reading file: " + e.getMessage());
        }
        
        return response;
    }
    
    public FileManagerResponse writeLines(String fileName, List<String> lines, boolean append) {
        FileManagerResponse response = new FileManagerResponse();
        
        try {
            Path filePath = Paths.get(fileName);
            Path parentDir = filePath.getParent();
            
            if (parentDir != null && !Files.exists(parentDir)) {
                Files.createDirectories(parentDir);
            }
            
            if (append && Files.exists(filePath)) {
                Files.write(filePath, lines, StandardOpenOption.APPEND);
            } else {
                Files.write(filePath, lines, StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING);
            }
            
            response.setStatus(true);
        } catch (IOException e) {
            response.setStatus(false);
            response.setMessage("Error writing file: " + e.getMessage());
        }
        
        return response;
    }
}