package com.example.Aditya.Chatdocs.controller;

import com.example.Aditya.Chatdocs.model.Document; // <-- ADDED THIS MISSING IMPORT
import com.example.Aditya.Chatdocs.service.FileUploadService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/files")
@RequiredArgsConstructor
public class FileUploadController {

    private final FileUploadService fileUploadService;

    // Browser-friendly form so a GET to /api/files/upload doesn't produce 405
    @GetMapping("/upload")
    public ResponseEntity<String> uploadForm() {
        String html = "<!doctype html><html><head><meta charset='utf-8'><title>Upload</title></head><body>"
                + "<h3>Upload file</h3>"
                + "<form method='post' enctype='multipart/form-data' action='/api/files/upload'>"
                + "<input type='file' name='file'/>"
                + "<button type='submit'>Upload</button>"
                + "</form></body></html>";
        return ResponseEntity.ok().header("Content-Type", "text/html; charset=UTF-8").body(html);
    }

    @PostMapping("/upload")
    public ResponseEntity<?> upload(@RequestParam("file") MultipartFile file) {
        try {
            Document savedDocument = fileUploadService.uploadFile(file);
            return ResponseEntity.ok(savedDocument);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Upload failed: " + e.getMessage());
        }
    }

    // Health endpoint for quick smoke tests
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("OK");
    }
}