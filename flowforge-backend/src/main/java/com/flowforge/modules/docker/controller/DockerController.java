package com.flowforge.modules.docker.controller;

import com.flowforge.common.ApiResponse;
import com.flowforge.modules.docker.dto.ContainerResponse;
import com.flowforge.modules.docker.service.DockerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/docker")
@RequiredArgsConstructor
public class DockerController {

    private final DockerService dockerService;

    @GetMapping("/containers")
    public ResponseEntity<ApiResponse<List<ContainerResponse>>> getContainers() {
        return ResponseEntity.ok(ApiResponse.success(dockerService.getContainers()));
    }

    @PostMapping("/containers/{id}/start")
    public ResponseEntity<ApiResponse<Void>> startContainer(@PathVariable String id) {
        dockerService.startContainer(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    @PostMapping("/containers/{id}/stop")
    public ResponseEntity<ApiResponse<Void>> stopContainer(@PathVariable String id) {
        dockerService.stopContainer(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    @DeleteMapping("/containers/{id}")
    public ResponseEntity<ApiResponse<Void>> removeContainer(@PathVariable String id) {
        dockerService.removeContainer(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    @GetMapping("/containers/{id}/logs")
    public ResponseEntity<ApiResponse<String>> getLogs(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.success(dockerService.getLogs(id)));
    }

    @GetMapping("/images")
    public ResponseEntity<ApiResponse<List<String>>> getImages() {
        return ResponseEntity.ok(ApiResponse.success(dockerService.getImages()));
    }
}
