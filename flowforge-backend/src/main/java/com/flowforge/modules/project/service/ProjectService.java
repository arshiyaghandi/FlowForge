package com.flowforge.modules.project.service;

import com.flowforge.modules.project.dto.CreateProjectRequest;
import com.flowforge.modules.project.dto.ProjectResponse;
import com.flowforge.modules.project.dto.ProjectStatsResponse;
import com.flowforge.modules.project.dto.UpdateProjectRequest;

import java.util.List;
import java.util.UUID;

public interface ProjectService {
    List<ProjectResponse> getProjects(UUID userId);
    ProjectResponse createProject(UUID userId, CreateProjectRequest request);
    ProjectResponse getProject(UUID projectId);
    ProjectResponse updateProject(UUID projectId, UpdateProjectRequest request);
    void deleteProject(UUID projectId);
    ProjectStatsResponse getProjectStats(UUID projectId);
    void addMember(UUID projectId, UUID userId, String role);
}
