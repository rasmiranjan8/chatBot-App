package com.project.chatBotAppBackend.dto.conversationDto;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import org.springframework.web.bind.annotation.RequestMapping;

@Data
@Getter
@Setter
public class CreateConversationRequestDto {
    private String title;
}
