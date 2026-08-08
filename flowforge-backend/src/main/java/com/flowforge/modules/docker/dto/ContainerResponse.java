package com.flowforge.modules.docker.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class ContainerResponse {
    private String id;
    private String name;
    private String image;
    private String status;
    private String ports;
    private LocalDateTime createdAt;
}
