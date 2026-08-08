package com.flowforge.modules.docker.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ContainerStatsResponse {
    private String cpuUsage;
    private String memoryUsage;
}
