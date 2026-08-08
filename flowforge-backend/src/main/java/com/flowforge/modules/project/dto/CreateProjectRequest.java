package com.flowforge.modules.project.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class CreateProjectRequest {
    @NotBlank
    private String name;
    private String description;
    @NotBlank
    private String key;
    private List<String> techStack;
    private LocalDate deadline;
    private String color;
    private String icon;
}
