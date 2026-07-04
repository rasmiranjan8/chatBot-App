package com.project.chatBotAppBackend.dto.userDto;

import lombok.Data;

@Data
public class LoginRequestDto {
    String username;
    String password;
}
