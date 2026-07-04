package com.project.chatBotAppBackend.dto.gemini;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class GeminiRequestDto {
    private String model;

    private String input;
}
