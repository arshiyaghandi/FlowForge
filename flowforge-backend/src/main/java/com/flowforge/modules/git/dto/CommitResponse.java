package com.flowforge.modules.git.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class CommitResponse {
    private String sha;
    private String message;
    private String author;
    private LocalDateTime date;
    private String url;
}
