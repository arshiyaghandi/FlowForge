package com.flowforge.modules.task.service;

import com.flowforge.modules.task.dto.*;
import java.util.List;
import java.util.UUID;

public interface TaskService {
    List<TaskResponse> getTasks(UUID projectId, String status);
    TaskResponse createTask(UUID projectId, CreateTaskRequest request);
    TaskResponse getTask(UUID id);
    TaskResponse updateTask(UUID id, UpdateTaskRequest request);
    TaskResponse updateStatus(UUID id, UpdateTaskStatusRequest request);
    void deleteTask(UUID id);
}
