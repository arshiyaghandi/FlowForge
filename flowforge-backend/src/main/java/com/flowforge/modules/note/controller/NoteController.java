package com.flowforge.modules.note.controller;

import com.flowforge.common.ApiResponse;
import com.flowforge.modules.note.dto.CreateNoteRequest;
import com.flowforge.modules.note.dto.NoteResponse;
import com.flowforge.modules.note.dto.UpdateNoteRequest;
import com.flowforge.modules.note.service.NoteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/notes")
@RequiredArgsConstructor
public class NoteController {

    private final NoteService noteService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<NoteResponse>>> getNotes(
            Authentication auth, @RequestParam(required = false) String search) {
        UUID userId = UUID.fromString(auth.getName());
        return ResponseEntity.ok(ApiResponse.success(noteService.getNotes(userId, search)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<NoteResponse>> createNote(
            Authentication auth, @Valid @RequestBody CreateNoteRequest request) {
        UUID userId = UUID.fromString(auth.getName());
        return ResponseEntity.ok(ApiResponse.success(noteService.createNote(userId, request)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<NoteResponse>> getNote(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(noteService.getNote(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<NoteResponse>> updateNote(
            @PathVariable UUID id, @RequestBody UpdateNoteRequest request) {
        return ResponseEntity.ok(ApiResponse.success(noteService.updateNote(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteNote(@PathVariable UUID id) {
        noteService.deleteNote(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    @PatchMapping("/{id}/pin")
    public ResponseEntity<ApiResponse<NoteResponse>> pinNote(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(noteService.pinNote(id)));
    }
}
