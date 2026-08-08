package com.flowforge.modules.analytics.service;

import com.flowforge.modules.analytics.dto.DashboardStatsResponse;
import com.flowforge.modules.analytics.dto.HeatmapDataPoint;
import com.flowforge.modules.analytics.dto.ProductivityResponse;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.UUID;

@Service
public class AnalyticsServiceImpl implements AnalyticsService {

    @Override
    public DashboardStatsResponse getDashboardStats(UUID userId) {
        return DashboardStatsResponse.builder()
                .totalProjects(0)
                .totalTasks(0)
                .completedTasks(0)
                .activeSprints(0)
                .productivityScore(100)
                .codingMinutes(0)
                .streakDays(0)
                .build();
    }

    @Override
    public ProductivityResponse getProductivity(UUID userId, String period) {
        return ProductivityResponse.builder()
                .labels(Collections.emptyList())
                .series(Collections.emptyList())
                .build();
    }

    @Override
    public List<HeatmapDataPoint> getHeatmap(UUID userId, int year) {
        return Collections.emptyList();
    }
}
