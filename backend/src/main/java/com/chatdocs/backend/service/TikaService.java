package com.chatdocs.backend.service;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xwpf.extractor.XWPFWordExtractor;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;

@Service
public class TikaService {

    /**
     * Extracts text content from a given MultipartFile based on its content type.
     * @param file The uploaded file (PDF, DOCX, or TXT).
     * @return The extracted text content.
     * @throws IOException if the file cannot be read.
     */
    public String extractText(MultipartFile file) throws IOException {
        String contentType = file.getContentType();

        // Basic null check
        if (contentType == null) {
            return "Error: Unknown file content type.";
        }

        try (InputStream stream = file.getInputStream()) {
            if (contentType.contains("pdf")) {
                return extractPdfText(stream);
            } else if (contentType.contains("officedocument.wordprocessingml.document")) {
                // This handles .docx files
                return extractDocxText(stream);
            } else if (contentType.contains("text/plain")) {
                return new String(file.getBytes());
            } else {
                return "Error: Unsupported file type: " + contentType;
            }
        }
    }

    private String extractPdfText(InputStream stream) throws IOException {
        // Load the PDF document
        try (PDDocument document = Loader.loadPDF(stream.readAllBytes())) {
            // Instantiate the stripper to pull text
            PDFTextStripper stripper = new PDFTextStripper();
            return stripper.getText(document);
        }
    }

    private String extractDocxText(InputStream stream) throws IOException {
        // Load the Word document
        try (XWPFDocument document = new XWPFDocument(stream);
             XWPFWordExtractor extractor = new XWPFWordExtractor(document)) {
            return extractor.getText();
        }
    }
}