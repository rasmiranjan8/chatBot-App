package com.project.chatBotAppBackend.dto.userDto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
@Data
public class ApiResponseDto {
    private String message;
    private int status;
    private LocalDateTime timestamp;
}
