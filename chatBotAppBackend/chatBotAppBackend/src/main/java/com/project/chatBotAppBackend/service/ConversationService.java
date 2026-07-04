package com.project.chatBotAppBackend.service;

import com.project.chatBotAppBackend.dto.conversationDto.ConversationResponseDto;
import com.project.chatBotAppBackend.dto.conversationDto.CreateConversationRequestDto;
import com.project.chatBotAppBackend.dto.userDto.UserResponseDto;
import com.project.chatBotAppBackend.entity.Conversation;
import com.project.chatBotAppBackend.entity.User;
import com.project.chatBotAppBackend.repository.ConversationRepository;
import com.project.chatBotAppBackend.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ConversationService {

    private final ConversationRepository conversationRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    @Transactional
    public ConversationResponseDto createConversation(User user, CreateConversationRequestDto conversationRequestDto) {

        Conversation conversation=conversationRepository.save(Conversation.builder()
                        .title(conversationRequestDto.getTitle())
                        .user(user)
                    .build());
        return modelMapper.map(conversation, ConversationResponseDto.class);
    }

    @Transactional
    public List<ConversationResponseDto> getUserConversations(User user) {
        return conversationRepository.findByUserId(user.getId())
                .stream()
                .map(conversation -> modelMapper.map(conversation, ConversationResponseDto.class))
                .toList();
    }

    @Transactional
    public ConversationResponseDto getConversation(Long id,User currentUser) {
        Conversation conversation =
                conversationRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Conversation not found"));

        if (!conversation.getUser().getId().equals(currentUser.getId())) {
            throw new AccessDeniedException("Access denied.");
        }

        return modelMapper.map(conversation,ConversationResponseDto.class);
    }

    @Transactional
    public ConversationResponseDto updateConversation(Long id, CreateConversationRequestDto dto,User currentUser) {
        Conversation conversation =
                conversationRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Conversation not found"));

        if (!conversation.getUser().getId().equals(currentUser.getId())) {
            throw new AccessDeniedException("Access denied.");
        }

        conversation.setTitle(dto.getTitle());

        Conversation updated =
                conversationRepository.save(conversation);

        return modelMapper.map(updated,ConversationResponseDto.class);
    }

    public void deleteConversation(Long id,User currentUser) {

        Conversation conversation =
                conversationRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Conversation not found"));
        if (!conversation.getUser().getId().equals(currentUser.getId())) {
            throw new AccessDeniedException("Access denied.");
        }

        conversationRepository.delete(conversation);
    }
}
