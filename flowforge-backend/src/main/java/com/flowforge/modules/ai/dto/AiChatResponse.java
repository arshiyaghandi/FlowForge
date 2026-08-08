package com.flowforge.modules.ai.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AiChatResponse {
    private String message;
    private String conversationId;
    private Integer tokens;
}
