package com.project.chatBotAppBackend.dto.userDto;

import lombok.Data;

@Data
public class UpdateUserRequestDto {
    private String username;
    private String email;
}
