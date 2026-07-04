package com.project.chatBotAppBackend.dto.messageDto;

import com.project.chatBotAppBackend.entity.type.Role;
import lombok.Data;

@Data
public class MessageRequestDto {
    private String content;
    private Role role;
}
