package com.project.chatBotAppBackend.service;

import com.project.chatBotAppBackend.dto.messageDto.MessageRequestDto;
import com.project.chatBotAppBackend.dto.messageDto.MessageResponseDto;
import com.project.chatBotAppBackend.entity.Conversation;
import com.project.chatBotAppBackend.entity.Message;
import com.project.chatBotAppBackend.entity.User;
import com.project.chatBotAppBackend.repository.ConversationRepository;
import com.project.chatBotAppBackend.repository.MessageRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;
    private final ConversationRepository conversationRepository;
    private final ModelMapper modelMapper;

    @Transactional
    public MessageResponseDto createMessage(
            Long conversationId,
            MessageRequestDto dto, User user) {

        Conversation conversation =
                conversationRepository.findById(conversationId)
                        .orElseThrow(() ->
                                new RuntimeException("Conversation not found"));
        if(!conversation.getUser().getId().equals(user.getId())){
            throw new AccessDeniedException("Access denied.");
        }

        Message message =
                messageRepository.save(

                        Message.builder()
                                .content(dto.getContent())
                                .role(dto.getRole())
                                .conversation(conversation)
                                .build());

        return modelMapper.map(message, MessageResponseDto.class);
    }

    @Transactional
    public List<MessageResponseDto> getMessages(
            Long conversationId,
            User currentUser) {

        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found"));

        if (!conversation.getUser().getId().equals(currentUser.getId())) {
            throw new AccessDeniedException("You are not allowed to access this conversation.");
        }

        return messageRepository.findByConversationId(conversationId)
                .stream()
                .map(message -> modelMapper.map(message, MessageResponseDto.class))
                .toList();
    }


    @Transactional
    public MessageResponseDto getMessage(Long id,User user){


        Message message =
                messageRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Message not found"));

        if(message.getConversation().getUser().getId().equals(user.getId())){
            throw new AccessDeniedException("Access Denied");
        }

        return modelMapper.map(message, MessageResponseDto.class);
    }

    @Transactional
    public MessageResponseDto updateMessage(
            Long id,
            MessageRequestDto dto){

        Message message =
                messageRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Message not found"));

        message.setContent(dto.getContent());

        Message updated =
                messageRepository.save(message);

        return modelMapper.map(updated, MessageResponseDto.class);
    }

    @Transactional
    public void deleteMessage(Long id){

        Message message =
                messageRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Message not found"));

        messageRepository.delete(message);
    }
}


