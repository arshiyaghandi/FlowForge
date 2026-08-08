package com.flowforge.modules.task.dto;

import lombok.Data;

@Data
public class UpdateTaskRequest {
    private String title;
    private String description;
    private String priority;
    private Integer storyPoints;
}
