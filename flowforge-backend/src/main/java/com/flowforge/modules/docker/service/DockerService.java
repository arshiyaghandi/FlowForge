package com.flowforge.modules.docker.service;

import com.flowforge.modules.docker.dto.ContainerResponse;
import java.util.List;

public interface DockerService {
    List<ContainerResponse> getContainers();
    void startContainer(String id);
    void stopContainer(String id);
    void removeContainer(String id);
    String getLogs(String id);
    List<String> getImages();
}
