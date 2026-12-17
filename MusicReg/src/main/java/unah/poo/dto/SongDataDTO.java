package unah.poo.dto;

public class SongDataDTO {
    private int id;
    private String lyric;
    private String song;
    private String video;
    private boolean deleted;
    
    // Constructor
    public SongDataDTO() {
        this.deleted = false;
    }
    
    // Getters and setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    
    public String getLyric() { return lyric; }
    public void setLyric(String lyric) { this.lyric = lyric; }
    
    public String getSong() { return song; }
    public void setSong(String song) { this.song = song; }
    
    public String getVideo() { return video; }
    public void setVideo(String video) { this.video = video; }
    
    public boolean isDeleted() { return deleted; }
    public void setDeleted(boolean deleted) { this.deleted = deleted; }
}