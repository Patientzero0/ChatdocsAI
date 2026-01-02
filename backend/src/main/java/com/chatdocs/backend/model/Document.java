package com.chatdocs.backend.model;

import org.springframework.data.annotation.Id;

@org.springframework.data.mongodb.core.mapping.Document(collection = "documents")
public class Document {

    @Id
    private String id;
    private String filename;
    private String url;
    private String contentType;
    private long size;

    // New field to store the text extracted by Tika
    private String content;

    public Document() { }

    private Document(Builder b) {
        this.id = b.id;
        this.filename = b.filename;
        this.url = b.url;
        this.contentType = b.contentType;
        this.size = b.size;
        this.content = b.content;
    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String id;
        private String filename;
        private String url;
        private String contentType;
        private long size;
        private String content;

        public Builder id(String id) { this.id = id; return this; }
        public Builder filename(String filename) { this.filename = filename; return this; }
        public Builder url(String url) { this.url = url; return this; }
        public Builder contentType(String contentType) { this.contentType = contentType; return this; }
        public Builder size(long size) { this.size = size; return this; }

        // Builder for the new content field
        public Builder content(String content) { this.content = content; return this; }

        public Document build() {
            return new Document(this);
        }
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getFilename() { return filename; }
    public void setFilename(String filename) { this.filename = filename; }
    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }
    public String getContentType() { return contentType; }
    public void setContentType(String contentType) { this.contentType = contentType; }
    public long getSize() { return size; }
    public void setSize(long size) { this.size = size; }

    // Getter/Setter for content
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
}