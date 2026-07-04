package com.project.chatBotAppBackend.controller;

import com.project.chatBotAppBackend.dto.gemini.ChatRequestDto;
import com.project.chatBotAppBackend.dto.gemini.ChatResponseDto;
import com.project.chatBotAppBackend.entity.User;
import com.project.chatBotAppBackend.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/chat")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    @PostMapping("/{conversationId}")
    public ResponseEntity<ChatResponseDto> chat(
            @PathVariable Long conversationId,
            @RequestBody ChatRequestDto dto,
            @AuthenticationPrincipal User user) {

        return ResponseEntity.ok(
                chatService.chat(conversationId, dto, user)
        );
    }

}
