package com.flowforge.modules.sprint.service;

import com.flowforge.modules.sprint.dto.BurndownDataPoint;
import com.flowforge.modules.sprint.dto.CreateSprintRequest;
import com.flowforge.modules.sprint.dto.SprintResponse;

import java.util.List;
import java.util.UUID;

public interface SprintService {
    List<SprintResponse> getSprints(UUID projectId);
    SprintResponse createSprint(UUID projectId, CreateSprintRequest request);
    SprintResponse getSprint(UUID id);
    List<BurndownDataPoint> getBurndown(UUID id);
    SprintResponse startSprint(UUID id);
    SprintResponse completeSprint(UUID id);
}
