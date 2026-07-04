package com.project.chatBotAppBackend.service;

import com.project.chatBotAppBackend.dto.gemini.ChatRequestDto;
import com.project.chatBotAppBackend.dto.gemini.ChatResponseDto;
import com.project.chatBotAppBackend.entity.Conversation;
import com.project.chatBotAppBackend.entity.Message;
import com.project.chatBotAppBackend.entity.User;
import com.project.chatBotAppBackend.entity.type.Role;
import com.project.chatBotAppBackend.repository.ConversationRepository;
import com.project.chatBotAppBackend.repository.MessageRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final GeminiService geminiService;
    private final MessageRepository messageRepository;
    private final ConversationRepository conversationRepository;

    @Transactional
    public ChatResponseDto chat(
            Long conversationId,
            ChatRequestDto dto,
            User currentUser) {

        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found"));

        if (!conversation.getUser().getId().equals(currentUser.getId())) {
            throw new AccessDeniedException("You are not allowed to access this conversation.");
        }

        Message userMessage = messageRepository.save(
                Message.builder()
                        .content(dto.getContent())
                        .role(Role.USER)
                        .conversation(conversation)
                        .build()
        );

        try {

            String aiResponse = geminiService.generateResponse(dto.getContent());

            Message assistantMessage = messageRepository.save(
                    Message.builder()
                            .content(aiResponse)
                            .role(Role.ASSISTANT)
                            .conversation(conversation)
                            .build()
            );

            return new ChatResponseDto(
                    conversation.getId(),
                    userMessage.getId(),
                    assistantMessage.getId(),
                    aiResponse,
                    assistantMessage.getCreatedAt(),
                    "SUCCESS"
            );

        } catch (Exception ex) {

            Message errorMessage = messageRepository.save(
                    Message.builder()
                            .content("Sorry, I couldn't generate a response. Please try again.")
                            .role(Role.SYSTEM)
                            .conversation(conversation)
                            .build()
            );

            return new ChatResponseDto(
                    conversation.getId(),
                    userMessage.getId(),
                    errorMessage.getId(),
                    errorMessage.getContent(),
                    errorMessage.getCreatedAt(),
                    "FAILED"
            );
        }
    }
}