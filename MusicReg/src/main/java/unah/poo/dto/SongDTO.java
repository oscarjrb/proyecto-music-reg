package unah.poo.dto;

public class SongDTO {
    private int id;
    private String email;
    private String author;
    private String name;
    private String album;
    private int genre;
    private String duration;
    private String date;
    private boolean deleted;
    
    // Constructor
    public SongDTO() {
        this.deleted = false;
    }
    
    // Getters and setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getAlbum() { return album; }
    public void setAlbum(String album) { this.album = album; }
    
    public int getGenre() { return genre; }
    public void setGenre(int genre) { this.genre = genre; }
    
    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }
    
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    
    public boolean isDeleted() { return deleted; }
    public void setDeleted(boolean deleted) { this.deleted = deleted; }
}