package com.flowforge.modules.ai.dto;

import lombok.Data;

@Data
public class GenerateDocsRequest {
    private String code;
    private String type;
}
