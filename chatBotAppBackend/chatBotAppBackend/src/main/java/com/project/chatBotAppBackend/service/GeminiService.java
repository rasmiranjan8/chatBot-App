package com.project.chatBotAppBackend.service;

import com.project.chatBotAppBackend.dto.gemini.ChatRequestDto;
import com.project.chatBotAppBackend.dto.gemini.ChatResponseDto;
import com.project.chatBotAppBackend.dto.gemini.GeminiRequestDto;
import com.project.chatBotAppBackend.dto.gemini.GeminiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
@RequiredArgsConstructor
public class GeminiService {

    private final RestClient restClient;

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    public String generateResponse(String prompt) {

        try {

            GeminiResponse response = restClient.post()
                    .uri(apiUrl)
                    .header("x-goog-api-key", apiKey)
                    .body(new GeminiRequestDto("gemini-3.5-flash", prompt))
                    .retrieve()
                    .body(GeminiResponse.class);

            if (response == null) {
                throw new RuntimeException("Empty response from Gemini");
            }

            return response.getSteps()
                    .stream()
                    .filter(step -> "model_output".equals(step.getType()))
                    .findFirst()
                    .orElseThrow(() ->
                            new RuntimeException("No model output found"))
                    .getContent()
                    .getFirst()
                    .getText();

        } catch (Exception ex) {

            throw new RuntimeException(
                    "Failed to call Gemini API",
                    ex
            );
        }
    }

}