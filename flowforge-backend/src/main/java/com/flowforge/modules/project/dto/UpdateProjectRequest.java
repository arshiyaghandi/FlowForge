package com.flowforge.modules.project.dto;

import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class UpdateProjectRequest {
    private String name;
    private String description;
    private String status;
    private String priority;
    private Integer progress;
    private List<String> techStack;
    private String repositoryUrl;
    private LocalDate deadline;
    private String color;
    private String icon;
}
