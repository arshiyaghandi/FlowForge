package com.flowforge.modules.sprint.controller;

import com.flowforge.common.ApiResponse;
import com.flowforge.modules.sprint.dto.BurndownDataPoint;
import com.flowforge.modules.sprint.dto.CreateSprintRequest;
import com.flowforge.modules.sprint.dto.SprintResponse;
import com.flowforge.modules.sprint.service.SprintService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class SprintController {

    private final SprintService sprintService;

    @GetMapping("/projects/{projectId}/sprints")
    public ResponseEntity<ApiResponse<List<SprintResponse>>> getSprints(@PathVariable UUID projectId) {
        return ResponseEntity.ok(ApiResponse.success(sprintService.getSprints(projectId)));
    }

    @PostMapping("/projects/{projectId}/sprints")
    public ResponseEntity<ApiResponse<SprintResponse>> createSprint(
            @PathVariable UUID projectId, @Valid @RequestBody CreateSprintRequest request) {
        return ResponseEntity.ok(ApiResponse.success(sprintService.createSprint(projectId, request)));
    }

    @GetMapping("/sprints/{id}")
    public ResponseEntity<ApiResponse<SprintResponse>> getSprint(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(sprintService.getSprint(id)));
    }

    @GetMapping("/sprints/{id}/burndown")
    public ResponseEntity<ApiResponse<List<BurndownDataPoint>>> getBurndown(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(sprintService.getBurndown(id)));
    }

    @PostMapping("/sprints/{id}/start")
    public ResponseEntity<ApiResponse<SprintResponse>> startSprint(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(sprintService.startSprint(id)));
    }

    @PostMapping("/sprints/{id}/complete")
    public ResponseEntity<ApiResponse<SprintResponse>> completeSprint(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(sprintService.completeSprint(id)));
    }
}
