package com.flowforge.modules.project.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@Builder
public class ProjectResponse {
    private UUID id;
    private String name;
    private String description;
    private String key;
    private String status;
    private String priority;
    private Integer progress;
    private List<String> techStack;
    private String repositoryUrl;
    private UUID ownerId;
    private LocalDate deadline;
    private String color;
    private String icon;
    private Integer memberCount;
    private Integer taskCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
