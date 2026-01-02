package com.chatdocs.backend.repository;

import com.chatdocs.backend.model.Document;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DocumentRepository extends MongoRepository<Document, String> {

    // CHANGED: Return a List instead of Optional.
    // This allows the query to return multiple files with the same name without crashing.
    List<Document> findByFilename(String filename);
}