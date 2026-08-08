package com.flowforge.modules.git.repository;

import com.flowforge.modules.git.entity.GitIntegration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface GitIntegrationRepository extends JpaRepository<GitIntegration, UUID> {
}
