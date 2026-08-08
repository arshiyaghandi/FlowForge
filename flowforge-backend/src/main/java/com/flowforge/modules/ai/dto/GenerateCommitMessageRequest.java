package com.flowforge.modules.ai.dto;

import lombok.Data;

@Data
public class GenerateCommitMessageRequest {
    private String diff;
    private String context;
}
