package com.project.chatBotAppBackend.dto.conversationDto;

import com.project.chatBotAppBackend.dto.userDto.UserResponseDto;
import com.project.chatBotAppBackend.entity.User;
import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@Builder
@AllArgsConstructor
public class ConversationResponseDto {
    private Long id;
    private String title;
    private LocalDateTime createdAt;
    private UserResponseDto user;


}
