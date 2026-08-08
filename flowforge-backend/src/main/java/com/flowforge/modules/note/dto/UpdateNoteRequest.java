package com.flowforge.modules.note.dto;

import lombok.Data;

import java.util.List;

@Data
public class UpdateNoteRequest {
    private String title;
    private String content;
    private List<String> tags;
}
