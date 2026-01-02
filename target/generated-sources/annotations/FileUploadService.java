package com.example.Aditya.Chatdocs.service;

import com.example.Aditya.Chatdocs.model.Document;
import com.example.Aditya.Chatdocs.repository.DocumentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.services.s3.model.S3Exception;

import java.io.File;
import java.io.IOException;

@Service
@RequiredArgsConstructor
public class FileUploadService {

    private final S3Service s3Service; // Assuming this service exists in your project
    private final DocumentRepository documentRepository;

    public Document uploadFile(MultipartFile file) throws IOException {

        // 1. Save locally
        File tempFile = File.createTempFile("upload-", file.getOriginalFilename());
        file.transferTo(tempFile);

        String key = "uploads/" + file.getOriginalFilename();

        // 2. Upload to S3 (with clearer error propagation)
        String s3Url;
        try {
            s3Url = s3Service.uploadFile(key, tempFile.getAbsolutePath());
        } catch (S3Exception e) {
            // Provide a concise actionable hint for the common 301/endpoint error
            throw new IOException("S3 upload failed: " + e.getMessage()
                    + ". Ensure aws.region in application.properties matches the bucket's region"
                    + " or set aws.endpoint-override to the provider endpoint.", e);
        }

        // 3. Delete temp file
        tempFile.delete();

        // 4. Save document metadata
        Document document = Document.builder()
                .filename(file.getOriginalFilename())
                .url(s3Url)
                .contentType(file.getContentType())
                .size(file.getSize())
                .build();

        return documentRepository.save(document);
    }
}