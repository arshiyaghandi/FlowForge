package com.flowforge.modules.task.service;

import com.flowforge.modules.project.repository.ProjectRepository;
import com.flowforge.modules.task.dto.*;
import com.flowforge.modules.task.entity.Task;
import com.flowforge.modules.task.repository.TaskRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;
    private final ProjectRepository projectRepository;

    @Override
    public List<TaskResponse> getTasks(UUID projectId, String status) {
        List<Task> tasks = (status != null && !status.isEmpty()) ?
                taskRepository.findByProjectIdAndStatus(projectId, status) :
                taskRepository.findByProjectId(projectId);
        return tasks.stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    public TaskResponse createTask(UUID projectId, CreateTaskRequest request) {
        Task task = new Task();
        task.setProject(projectRepository.findById(projectId).orElseThrow());
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        if (request.getPriority() != null) task.setPriority(request.getPriority());
        return mapToDto(taskRepository.save(task));
    }

    @Override
    public TaskResponse getTask(UUID id) {
        return mapToDto(taskRepository.findById(id).orElseThrow());
    }

    @Override
    public TaskResponse updateTask(UUID id, UpdateTaskRequest request) {
        Task task = taskRepository.findById(id).orElseThrow();
        if (request.getTitle() != null) task.setTitle(request.getTitle());
        if (request.getDescription() != null) task.setDescription(request.getDescription());
        if (request.getPriority() != null) task.setPriority(request.getPriority());
        if (request.getStoryPoints() != null) task.setStoryPoints(request.getStoryPoints());
        return mapToDto(taskRepository.save(task));
    }

    @Override
    public TaskResponse updateStatus(UUID id, UpdateTaskStatusRequest request) {
        Task task = taskRepository.findById(id).orElseThrow();
        task.setStatus(request.getStatus());
        return mapToDto(taskRepository.save(task));
    }

    @Override
    public void deleteTask(UUID id) {
        taskRepository.deleteById(id);
    }

    private TaskResponse mapToDto(Task t) {
        return TaskResponse.builder()
                .id(t.getId())
                .projectId(t.getProject().getId())
                .title(t.getTitle())
                .description(t.getDescription())
                .status(t.getStatus())
                .priority(t.getPriority())
                .build();
    }
}
