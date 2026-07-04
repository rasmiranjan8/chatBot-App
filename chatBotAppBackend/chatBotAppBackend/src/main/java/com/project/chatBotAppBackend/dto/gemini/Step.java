package com.project.chatBotAppBackend.dto.gemini;

import lombok.Data;

import java.util.List;

@Data
public class Step {

    private String type;

    private List<Content> content;

}
