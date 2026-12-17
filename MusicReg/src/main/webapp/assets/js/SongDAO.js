class SongDAO {
    constructor() {
        this.storageKey = "musicreg-recent-songs";
        this.maxRecent = 9;
    }
    
    addToRecentSongs(songId) {
        let recent = this.getRecentSongs();
        recent.unshift(songId);
        
        // Mantener solo los últimos 9
        if (recent.length > this.maxRecent) {
            recent = recent.slice(0, this.maxRecent);
        }
        
        localStorage.setItem(this.storageKey, JSON.stringify(recent));
    }
    
    getRecentSongs() {
        let recent = localStorage.getItem(this.storageKey);
        if (!recent) return [];
        try {
            let parsed = JSON.parse(recent);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            return [];
        }
    }

    clearRecentSongs() {
        localStorage.removeItem(this.storageKey);
    }

    loadRecentSongs(callback, includeAll) {
        let xhr = new XMLHttpRequest();
        xhr.open("GET", "GetRecentSongsServlet" + (includeAll ? "?all=true" : ""));
        xhr.addEventListener("readystatechange", function() {
            if (this.readyState === XMLHttpRequest.DONE) {
                if (this.status !== 200) { callback([]); return; }
                try {
                    let songs = JSON.parse(this.responseText);
                    callback(Array.isArray(songs) ? songs : []);
                } catch (error) { callback([]); }
            }
        });
        xhr.addEventListener("error", function() { callback([]); });
        xhr.send();
    }
}