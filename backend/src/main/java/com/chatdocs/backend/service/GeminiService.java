package com.chatdocs.backend.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class GeminiService {

    private final ChatClient chatClient;

    // A system prompt to instruct the AI on how to behave for RAG tasks
    private static final String RAG_INSTRUCTION = """
            You are a helpful document assistant.
            Use the following pieces of context to answer the question at the end.
            If you don't know the answer based on the context, just say that you don't know, don't try to make up an answer.
            """;

    public GeminiService(ChatClient chatClient) {
        this.chatClient = chatClient;
    }

    /**
     * Simple Chat: Just sends the prompt to Gemini.
     */
    public String getResponse(String prompt) {
        return chatClient.prompt()
                .user(prompt)
                .call()
                .content();
    }

    /**
     * RAG Chat: Sends the document text AND the question to Gemini.
     * @param documentContent The text extracted from the PDF/DOCX.
     * @param userQuestion The user's question.
     * @return The AI's answer based on the document.
     */
    public String getGroundedResponse(String documentContent, String userQuestion) {
        // We construct a specific prompt template
        return chatClient.prompt()
                .system(RAG_INSTRUCTION)
                .user(u -> u.text("Context:\n{context}\n\nQuestion:\n{question}")
                        .param("context", documentContent)
                        .param("question", userQuestion))
                .call()
                .content();
    }
}