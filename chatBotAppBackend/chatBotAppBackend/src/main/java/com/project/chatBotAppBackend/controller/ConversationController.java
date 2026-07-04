package com.project.chatBotAppBackend.controller;

import com.project.chatBotAppBackend.dto.conversationDto.ConversationResponseDto;
import com.project.chatBotAppBackend.dto.conversationDto.CreateConversationRequestDto;
import com.project.chatBotAppBackend.entity.User;
import com.project.chatBotAppBackend.service.ConversationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/conversations")
public class ConversationController {

    private final ConversationService conversationService;

    @PostMapping
    public ResponseEntity<ConversationResponseDto> createConversation(@RequestBody CreateConversationRequestDto conversationRequestDto,
    @AuthenticationPrincipal User user){
        return ResponseEntity.ok(conversationService.createConversation(user,conversationRequestDto));
    }

    @GetMapping("/user")
    public ResponseEntity<List<ConversationResponseDto>> getConversationsOfOneUser(@AuthenticationPrincipal User user){
        return ResponseEntity.ok(conversationService.getUserConversations(user));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ConversationResponseDto>
    getConversation(@PathVariable Long id,@AuthenticationPrincipal User user){

        return ResponseEntity.ok(
                conversationService.getConversation(id,user));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ConversationResponseDto>
    updateConversation(
            @PathVariable Long id,
            @RequestBody CreateConversationRequestDto dto,
            @AuthenticationPrincipal User user){

        return ResponseEntity.ok(
                conversationService.updateConversation(id,dto,user));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String>
    deleteConversation(@PathVariable Long id,@AuthenticationPrincipal User user){

        conversationService.deleteConversation(id,user);

        return ResponseEntity.ok("Conversation deleted successfully.");
    }
}
