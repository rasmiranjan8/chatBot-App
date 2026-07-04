package com.project.chatBotAppBackend.dto.gemini;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class ChatResponseDto {

    private Long conversationId;

    private Long userMessageId;

    private Long assistantMessageId;

    private String response;

    private LocalDateTime timestamp;

    private String status;
}