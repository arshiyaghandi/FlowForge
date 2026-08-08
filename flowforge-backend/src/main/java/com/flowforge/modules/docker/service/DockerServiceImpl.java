package com.flowforge.modules.docker.service;

import com.flowforge.modules.docker.dto.ContainerResponse;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class DockerServiceImpl implements DockerService {

    @Override
    public List<ContainerResponse> getContainers() {
        return List.of(
            ContainerResponse.builder()
                .id("container-1")
                .name("postgres-db")
                .image("postgres:16")
                .status("Running")
                .ports("5432:5432")
                .createdAt(LocalDateTime.now())
                .build()
        );
    }

    @Override
    public void startContainer(String id) {}

    @Override
    public void stopContainer(String id) {}

    @Override
    public void removeContainer(String id) {}

    @Override
    public String getLogs(String id) {
        return "Log output for " + id;
    }

    @Override
    public List<String> getImages() {
        return List.of("postgres:16", "redis:latest");
    }
}
