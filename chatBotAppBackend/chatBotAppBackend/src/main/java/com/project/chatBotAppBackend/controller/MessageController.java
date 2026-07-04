package com.project.chatBotAppBackend.controller;

import com.project.chatBotAppBackend.dto.messageDto.MessageRequestDto;
import com.project.chatBotAppBackend.dto.messageDto.MessageResponseDto;
import com.project.chatBotAppBackend.entity.User;
import com.project.chatBotAppBackend.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/message")
public class MessageController {
    private final MessageService messageService;

    @PostMapping("/{conversationId}")
    public ResponseEntity<MessageResponseDto> createMessage(
            @PathVariable Long conversationId,
            @RequestBody MessageRequestDto dto,
            @AuthenticationPrincipal User user){

        return ResponseEntity.ok(
                messageService.createMessage(conversationId,dto,user));
    }

    @GetMapping("/conversation/{conversationId}")
    public ResponseEntity<List<MessageResponseDto>>
    getMessages(@PathVariable Long conversationId,@AuthenticationPrincipal User user){

        return ResponseEntity.ok(
                messageService.getMessages(conversationId,user));
    }

    @GetMapping("/{id}")
    public ResponseEntity<MessageResponseDto>
    getMessage(@PathVariable Long id,@AuthenticationPrincipal User user){

        return ResponseEntity.ok(
                messageService.getMessage(id,user));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MessageResponseDto>
    updateMessage(
            @PathVariable Long id,
            @RequestBody MessageRequestDto dto){

        return ResponseEntity.ok(
                messageService.updateMessage(id,dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String>
    deleteMessage(@PathVariable Long id){

        messageService.deleteMessage(id);

        return ResponseEntity.ok("Message deleted successfully.");
    }
}
