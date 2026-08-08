package com.flowforge.modules.analytics.service;

import com.flowforge.modules.analytics.dto.DashboardStatsResponse;
import com.flowforge.modules.analytics.dto.HeatmapDataPoint;
import com.flowforge.modules.analytics.dto.ProductivityResponse;
import java.util.List;
import java.util.UUID;

public interface AnalyticsService {
    DashboardStatsResponse getDashboardStats(UUID userId);
    ProductivityResponse getProductivity(UUID userId, String period);
    List<HeatmapDataPoint> getHeatmap(UUID userId, int year);
}
