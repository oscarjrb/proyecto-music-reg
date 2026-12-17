package unah.poo.file;

import java.util.List;
import java.util.LinkedList;

public class FileManagerResponse {
    private boolean status;
    private String message;
    private List<String> lines;
    
    public FileManagerResponse() {
        this.lines = new LinkedList<>();
    }
    
    // Getters and setters
    public boolean getStatus() { return status; }
    public void setStatus(boolean status) { this.status = status; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    
    public List<String> getLines() { return lines; }
    public void setLines(List<String> lines) { this.lines = lines; }
}