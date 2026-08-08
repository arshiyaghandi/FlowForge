package com.flowforge.modules.sprint.service;

import com.flowforge.modules.project.repository.ProjectRepository;
import com.flowforge.modules.sprint.dto.BurndownDataPoint;
import com.flowforge.modules.sprint.dto.CreateSprintRequest;
import com.flowforge.modules.sprint.dto.SprintResponse;
import com.flowforge.modules.sprint.entity.Sprint;
import com.flowforge.modules.sprint.repository.SprintRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SprintServiceImpl implements SprintService {

    private final SprintRepository sprintRepository;
    private final ProjectRepository projectRepository;

    @Override
    public List<SprintResponse> getSprints(UUID projectId) {
        return sprintRepository.findByProjectId(projectId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public SprintResponse createSprint(UUID projectId, CreateSprintRequest request) {
        Sprint s = new Sprint();
        s.setProject(projectRepository.findById(projectId).orElseThrow());
        s.setName(request.getName());
        s.setGoal(request.getGoal());
        s.setStartDate(request.getStartDate());
        s.setEndDate(request.getEndDate());
        return mapToDto(sprintRepository.save(s));
    }

    @Override
    public SprintResponse getSprint(UUID id) {
        return mapToDto(sprintRepository.findById(id).orElseThrow());
    }

    @Override
    public List<BurndownDataPoint> getBurndown(UUID id) {
        return Collections.emptyList(); // Stub
    }

    @Override
    public SprintResponse startSprint(UUID id) {
        Sprint s = sprintRepository.findById(id).orElseThrow();
        s.setStatus("ACTIVE");
        return mapToDto(sprintRepository.save(s));
    }

    @Override
    public SprintResponse completeSprint(UUID id) {
        Sprint s = sprintRepository.findById(id).orElseThrow();
        s.setStatus("COMPLETED");
        return mapToDto(sprintRepository.save(s));
    }

    private SprintResponse mapToDto(Sprint s) {
        return SprintResponse.builder()
                .id(s.getId())
                .projectId(s.getProject().getId())
                .name(s.getName())
                .goal(s.getGoal())
                .status(s.getStatus())
                .startDate(s.getStartDate())
                .endDate(s.getEndDate())
                .build();
    }
}
