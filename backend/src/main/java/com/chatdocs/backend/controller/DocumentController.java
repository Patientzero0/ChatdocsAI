package com.chatdocs.backend.controller;

import com.chatdocs.backend.model.Document;
import com.chatdocs.backend.repository.DocumentRepository;
import com.chatdocs.backend.service.GeminiService;
import com.chatdocs.backend.service.TikaService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
// IMPORTANT: This allows your frontend (e.g., localhost:3000) to call this backend.
@CrossOrigin(origins = "*")
public class DocumentController {

    private final GeminiService geminiService;
    private final TikaService tikaService;
    private final DocumentRepository documentRepository;

    public DocumentController(GeminiService geminiService, TikaService tikaService, DocumentRepository documentRepository) {
        this.geminiService = geminiService;
        this.tikaService = tikaService;
        this.documentRepository = documentRepository;
    }

    // 1. Standard Chat Endpoint (No Context)
    @GetMapping("/ask")
    public String askGemini(@RequestParam(value = "question", defaultValue = "Hello") String question) {
        return geminiService.getResponse(question);
    }

    // 2. File Upload Endpoint (Extracts text & Saves Metadata + Content)
    @PostMapping("/upload")
    public ResponseEntity<String> uploadDocument(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return new ResponseEntity<>("Please select a file to upload.", HttpStatus.BAD_REQUEST);
        }

        try {
            // A. Extract text using TikaService
            String extractedText = tikaService.extractText(file);

            // B. Save metadata AND content to MongoDB
            Document doc = Document.builder()
                    .filename(file.getOriginalFilename())
                    .contentType(file.getContentType())
                    .size(file.getSize())
                    .url("local_storage/" + file.getOriginalFilename())
                    .content(extractedText) // <--- Storing the extracted text for RAG
                    .build();

            documentRepository.save(doc);

            // Return JSON structure so frontend can parse it easily
            return new ResponseEntity<>("{\"message\": \"File uploaded successfully\", \"filename\": \"" + doc.getFilename() + "\"}", HttpStatus.OK);

        } catch (IOException e) {
            return new ResponseEntity<>("Failed to process file: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // 3. RAG Endpoint (Chat with REAL Document Content)
    @GetMapping("/ask-doc")
    public ResponseEntity<String> askDocument(@RequestParam("filename") String filename, @RequestParam("question") String question) {

        // CHANGED: Use a List to find documents. This prevents the "IncorrectResultSizeDataAccessException"
        // if you accidentally uploaded the same file twice.
        List<Document> docs = documentRepository.findByFilename(filename);

        if (docs.isEmpty()) {
            return new ResponseEntity<>("Document not found: " + filename, HttpStatus.NOT_FOUND);
        }

        // FAIL-SAFE: Just pick the first document found in the list
        Document doc = docs.get(0);

        // B. Get the saved text content
        String documentContent = doc.getContent();

        if (documentContent == null || documentContent.isEmpty()) {
            return new ResponseEntity<>("Document has no text content.", HttpStatus.BAD_REQUEST);
        }

        // C. Send text + question to Gemini
        String answer = geminiService.getGroundedResponse(documentContent, question);

        return new ResponseEntity<>(answer, HttpStatus.OK);
    }
}