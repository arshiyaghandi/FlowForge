package com.flowforge.modules.ai.dto;

import lombok.Data;

@Data
public class AiChatRequest {
    private String message;
    private String conversationId;
    private String context;
}
