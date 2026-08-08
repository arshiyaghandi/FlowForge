package com.flowforge.modules.analytics.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardStatsResponse {
    private long totalProjects;
    private long totalTasks;
    private long completedTasks;
    private long activeSprints;
    private long productivityScore;
    private long codingMinutes;
    private long streakDays;
}
