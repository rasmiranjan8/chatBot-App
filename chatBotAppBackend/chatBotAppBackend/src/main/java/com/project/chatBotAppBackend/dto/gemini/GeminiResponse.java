package com.project.chatBotAppBackend.dto.gemini;

import lombok.Data;

import java.util.List;

@Data
public class GeminiResponse {

    private List<Step> steps;

}
