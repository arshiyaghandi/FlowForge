package com.flowforge.modules.note.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.List;

@Data
public class CreateNoteRequest {
    @NotBlank
    private String title;
    private String content;
    private List<String> tags;
}
