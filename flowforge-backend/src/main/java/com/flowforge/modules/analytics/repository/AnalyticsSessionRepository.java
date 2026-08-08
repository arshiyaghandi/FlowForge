package com.flowforge.modules.analytics.repository;

import com.flowforge.modules.analytics.entity.AnalyticsSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface AnalyticsSessionRepository extends JpaRepository<AnalyticsSession, UUID> {
}
