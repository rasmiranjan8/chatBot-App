package com.project.chatBotAppBackend.dto.messageDto;

import com.project.chatBotAppBackend.dto.conversationDto.ConversationResponseDto;
import com.project.chatBotAppBackend.entity.type.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MessageResponseDto {
    private Long id;

    private String content;

    private Role role;

    private LocalDateTime createdAt;
}
