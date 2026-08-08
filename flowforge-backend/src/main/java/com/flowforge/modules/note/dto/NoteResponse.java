package com.flowforge.modules.note.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;
import java.util.UUID;

@Data
@Builder
public class NoteResponse {
    private UUID id;
    private String title;
    private String content;
    private List<String> tags;
    private boolean isPinned;
    private boolean isArchived;
}
