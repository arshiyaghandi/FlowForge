package com.flowforge.modules.project.service;

import com.flowforge.modules.auth.repository.UserRepository;
import com.flowforge.modules.project.dto.CreateProjectRequest;
import com.flowforge.modules.project.dto.ProjectResponse;
import com.flowforge.modules.project.dto.ProjectStatsResponse;
import com.flowforge.modules.project.dto.UpdateProjectRequest;
import com.flowforge.modules.project.entity.Project;
import com.flowforge.modules.project.repository.ProjectRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    @Override
    public List<ProjectResponse> getProjects(UUID userId) {
        return projectRepository.findByOwnerId(userId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public ProjectResponse createProject(UUID userId, CreateProjectRequest request) {
        if (projectRepository.existsByKey(request.getKey())) {
            throw new IllegalArgumentException("Project key already exists");
        }
        Project p = new Project();
        p.setName(request.getName());
        p.setDescription(request.getDescription());
        p.setKey(request.getKey());
        p.setTechStack(request.getTechStack());
        p.setDeadline(request.getDeadline());
        p.setColor(request.getColor());
        p.setIcon(request.getIcon());
        p.setOwner(userRepository.findById(userId).orElseThrow());
        return mapToDto(projectRepository.save(p));
    }

    @Override
    public ProjectResponse getProject(UUID projectId) {
        return mapToDto(projectRepository.findById(projectId)
                .orElseThrow(() -> new EntityNotFoundException("Project not found")));
    }

    @Override
    public ProjectResponse updateProject(UUID projectId, UpdateProjectRequest request) {
        Project p = projectRepository.findById(projectId).orElseThrow();
        if (request.getName() != null) p.setName(request.getName());
        if (request.getDescription() != null) p.setDescription(request.getDescription());
        if (request.getStatus() != null) p.setStatus(request.getStatus());
        if (request.getPriority() != null) p.setPriority(request.getPriority());
        if (request.getProgress() != null) p.setProgress(request.getProgress());
        if (request.getTechStack() != null) p.setTechStack(request.getTechStack());
        if (request.getRepositoryUrl() != null) p.setRepositoryUrl(request.getRepositoryUrl());
        if (request.getDeadline() != null) p.setDeadline(request.getDeadline());
        if (request.getColor() != null) p.setColor(request.getColor());
        if (request.getIcon() != null) p.setIcon(request.getIcon());
        return mapToDto(projectRepository.save(p));
    }

    @Override
    public void deleteProject(UUID projectId) {
        projectRepository.deleteById(projectId);
    }

    @Override
    public ProjectStatsResponse getProjectStats(UUID projectId) {
        // Stub
        return ProjectStatsResponse.builder().totalTasks(0).completedTasks(0).inProgressTasks(0).overdueTasks(0).build();
    }

    @Override
    public void addMember(UUID projectId, UUID userId, String role) {
        // Stub
    }

    private ProjectResponse mapToDto(Project p) {
        return ProjectResponse.builder()
                .id(p.getId())
                .name(p.getName())
                .description(p.getDescription())
                .key(p.getKey())
                .status(p.getStatus())
                .priority(p.getPriority())
                .progress(p.getProgress())
                .techStack(p.getTechStack())
                .repositoryUrl(p.getRepositoryUrl())
                .ownerId(p.getOwner().getId())
                .deadline(p.getDeadline())
                .color(p.getColor())
                .icon(p.getIcon())
                .memberCount(1)
                .taskCount(0)
                .createdAt(p.getCreatedAt())
                .updatedAt(p.getUpdatedAt())
                .build();
    }
}
