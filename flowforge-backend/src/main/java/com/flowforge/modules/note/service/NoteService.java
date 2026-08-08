package com.flowforge.modules.note.service;

import com.flowforge.modules.note.dto.CreateNoteRequest;
import com.flowforge.modules.note.dto.NoteResponse;
import com.flowforge.modules.note.dto.UpdateNoteRequest;

import java.util.List;
import java.util.UUID;

public interface NoteService {
    List<NoteResponse> getNotes(UUID userId, String search);
    NoteResponse createNote(UUID userId, CreateNoteRequest request);
    NoteResponse getNote(UUID id);
    NoteResponse updateNote(UUID id, UpdateNoteRequest request);
    void deleteNote(UUID id);
    NoteResponse pinNote(UUID id);
}
