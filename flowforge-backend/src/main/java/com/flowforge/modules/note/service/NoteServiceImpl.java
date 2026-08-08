package com.flowforge.modules.note.service;

import com.flowforge.modules.auth.repository.UserRepository;
import com.flowforge.modules.note.dto.CreateNoteRequest;
import com.flowforge.modules.note.dto.NoteResponse;
import com.flowforge.modules.note.dto.UpdateNoteRequest;
import com.flowforge.modules.note.entity.Note;
import com.flowforge.modules.note.repository.NoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NoteServiceImpl implements NoteService {

    private final NoteRepository noteRepository;
    private final UserRepository userRepository;

    @Override
    public List<NoteResponse> getNotes(UUID userId, String search) {
        return noteRepository.findByUserId(userId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public NoteResponse createNote(UUID userId, CreateNoteRequest request) {
        Note note = new Note();
        note.setUser(userRepository.findById(userId).orElseThrow());
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setTags(request.getTags());
        return mapToDto(noteRepository.save(note));
    }

    @Override
    public NoteResponse getNote(UUID id) {
        return mapToDto(noteRepository.findById(id).orElseThrow());
    }

    @Override
    public NoteResponse updateNote(UUID id, UpdateNoteRequest request) {
        Note note = noteRepository.findById(id).orElseThrow();
        if (request.getTitle() != null) note.setTitle(request.getTitle());
        if (request.getContent() != null) note.setContent(request.getContent());
        if (request.getTags() != null) note.setTags(request.getTags());
        return mapToDto(noteRepository.save(note));
    }

    @Override
    public void deleteNote(UUID id) {
        noteRepository.deleteById(id);
    }

    @Override
    public NoteResponse pinNote(UUID id) {
        Note note = noteRepository.findById(id).orElseThrow();
        note.setPinned(!note.isPinned());
        return mapToDto(noteRepository.save(note));
    }

    private NoteResponse mapToDto(Note n) {
        return NoteResponse.builder()
                .id(n.getId())
                .title(n.getTitle())
                .content(n.getContent())
                .tags(n.getTags())
                .isPinned(n.isPinned())
                .isArchived(n.isArchived())
                .build();
    }
}
