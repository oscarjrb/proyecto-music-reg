package unah.poo.configuration;

import java.util.ArrayList;
import java.util.List;

public class Configuration {
    public static final String CSV_SEPARATOR = ",";
    public static final String MODEL_DIR = "data";
    public static final String SONG_MODEL_FILE = "Song.csv";
    public static final String DATA_MODEL_FILE = "Data.csv";
    
    // Column indexes for Song.model
    public static final int CSV_COLUMN_ID = 0;
    public static final int CSV_COLUMN_EMAIL = 1;
    public static final int CSV_COLUMN_AUTHOR = 2;
    public static final int CSV_COLUMN_NAME = 3;
    public static final int CSV_COLUMN_ALBUM = 4;
    public static final int CSV_COLUMN_GENRE = 5;
    public static final int CSV_COLUMN_DURATION = 6;
    public static final int CSV_COLUMN_DATE = 7;
    public static final int CSV_COLUMN_DELETED = 8;
    
    // Column indexes for Data.model
    public static final int CSV_DATA_COLUMN_ID = 0;
    public static final int CSV_DATA_COLUMN_LYRIC = 1;
    public static final int CSV_DATA_COLUMN_SONG = 2;
    public static final int CSV_DATA_COLUMN_VIDEO = 3;
    public static final int CSV_DATA_COLUMN_DELETED = 4;

    public static String formatCsvLine(String... values) {
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < values.length; i++) {
            if (i > 0) line.append(CSV_SEPARATOR);
            String value = values[i] == null ? "" : values[i];
            for (int j = 0; j < value.length(); j++) {
                char character = value.charAt(j);
                if (character == '\\' || character == ',') line.append('\\');
                if (character == '\n') line.append("\\n");
                else if (character == '\r') line.append("\\r");
                else line.append(character);
            }
        }
        return line.toString();
    }

    public static List<String> parseCsvLine(String line) {
        List<String> values = new ArrayList<>();
        StringBuilder value = new StringBuilder();
        boolean escaped = false;
        for (int i = 0; i < line.length(); i++) {
            char character = line.charAt(i);
            if (escaped) {
                if (character == 'n') value.append('\n');
                else if (character == 'r') value.append('\r');
                else if (character == ',' || character == '\\') value.append(character);
                else value.append('\\').append(character);
                escaped = false;
            } else if (character == '\\') {
                escaped = true;
            } else if (character == ',') {
                values.add(value.toString());
                value.setLength(0);
            } else {
                value.append(character);
            }
        }
        if (escaped) value.append('\\');
        values.add(value.toString());
        return values;
    }
}
