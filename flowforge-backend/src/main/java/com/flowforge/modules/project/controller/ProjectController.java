package com.flowforge.modules.project.controller;

import com.flowforge.common.ApiResponse;
import com.flowforge.modules.project.dto.CreateProjectRequest;
import com.flowforge.modules.project.dto.ProjectResponse;
import com.flowforge.modules.project.dto.ProjectStatsResponse;
import com.flowforge.modules.project.dto.UpdateProjectRequest;
import com.flowforge.modules.project.service.ProjectService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<ProjectResponse>>> getProjects(Authentication auth) {
        UUID userId = UUID.fromString(auth.getName());
        return ResponseEntity.ok(ApiResponse.success(projectService.getProjects(userId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ProjectResponse>> createProject(
            Authentication auth, @Valid @RequestBody CreateProjectRequest request) {
        UUID userId = UUID.fromString(auth.getName());
        return ResponseEntity.ok(ApiResponse.success(projectService.createProject(userId, request)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ProjectResponse>> getProject(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(projectService.getProject(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ProjectResponse>> updateProject(
            @PathVariable UUID id, @RequestBody UpdateProjectRequest request) {
        return ResponseEntity.ok(ApiResponse.success(projectService.updateProject(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProject(@PathVariable UUID id) {
        projectService.deleteProject(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    @GetMapping("/{id}/stats")
    public ResponseEntity<ApiResponse<ProjectStatsResponse>> getStats(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(projectService.getProjectStats(id)));
    }

    @PostMapping("/{id}/members")
    public ResponseEntity<ApiResponse<Void>> addMember(
            @PathVariable UUID id, @RequestParam UUID userId, @RequestParam(defaultValue = "MEMBER") String role) {
        projectService.addMember(id, userId, role);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}
