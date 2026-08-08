package com.flowforge.modules.project.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProjectStatsResponse {
    private long totalTasks;
    private long completedTasks;
    private long inProgressTasks;
    private long overdueTasks;
}
