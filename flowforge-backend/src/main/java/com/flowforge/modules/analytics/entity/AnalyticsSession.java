package com.flowforge.modules.analytics.entity;

import com.flowforge.common.BaseEntity;
import com.flowforge.modules.auth.entity.User;
import com.flowforge.modules.project.entity.Project;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Entity
@Table(name = "analytics_sessions")
public class AnalyticsSession extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id")
    private Project project;

    @Column(name = "session_date", nullable = false)
    private LocalDate sessionDate;

    @Column(name = "coding_minutes")
    private Integer codingMinutes = 0;

    @Column(name = "focus_minutes")
    private Integer focusMinutes = 0;

    @Column(name = "tasks_completed")
    private Integer tasksCompleted = 0;

    @Column(name = "commits_count")
    private Integer commitsCount = 0;
}
