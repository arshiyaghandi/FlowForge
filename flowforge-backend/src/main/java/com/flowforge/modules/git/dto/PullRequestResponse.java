package com.flowforge.modules.git.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class PullRequestResponse {
    private Integer number;
    private String title;
    private String status;
    private String author;
    private LocalDateTime createdAt;
    private String url;
}
