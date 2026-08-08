package com.flowforge.modules.analytics.controller;

import com.flowforge.common.ApiResponse;
import com.flowforge.modules.analytics.dto.DashboardStatsResponse;
import com.flowforge.modules.analytics.dto.HeatmapDataPoint;
import com.flowforge.modules.analytics.dto.ProductivityResponse;
import com.flowforge.modules.analytics.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<DashboardStatsResponse>> getDashboardStats(Authentication auth) {
        UUID userId = UUID.fromString(auth.getName());
        return ResponseEntity.ok(ApiResponse.success(analyticsService.getDashboardStats(userId)));
    }

    @GetMapping("/productivity")
    public ResponseEntity<ApiResponse<ProductivityResponse>> getProductivity(
            Authentication auth, @RequestParam(defaultValue = "weekly") String period) {
        UUID userId = UUID.fromString(auth.getName());
        return ResponseEntity.ok(ApiResponse.success(analyticsService.getProductivity(userId, period)));
    }

    @GetMapping("/heatmap")
    public ResponseEntity<ApiResponse<List<HeatmapDataPoint>>> getHeatmap(
            Authentication auth, @RequestParam(defaultValue = "2025") int year) {
        UUID userId = UUID.fromString(auth.getName());
        return ResponseEntity.ok(ApiResponse.success(analyticsService.getHeatmap(userId, year)));
    }
}
