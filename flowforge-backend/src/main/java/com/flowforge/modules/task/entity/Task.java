package com.flowforge.modules.task.entity;

import com.flowforge.common.BaseEntity;
import com.flowforge.modules.auth.entity.User;
import com.flowforge.modules.project.entity.Project;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.UUID;

@Getter
@Setter
@Entity
@Table(name = "tasks")
public class Task extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @Column(name = "sprint_id")
    private UUID sprintId;

    @Column(name = "parent_task_id")
    private UUID parentTaskId;

    @Column(nullable = false, length = 500)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 50)
    private String status = "BACKLOG";

    @Column(length = 50)
    private String priority = "MEDIUM";

    @Column(name = "story_points")
    private Integer storyPoints;

    @Column(name = "estimated_hours")
    private Double estimatedHours;

    @Column(name = "actual_hours")
    private Double actualHours;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assignee_id")
    private User assignee;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reporter_id")
    private User reporter;

    private LocalDate deadline;

    @Column(name = "related_branch")
    private String relatedBranch;

    @Column(name = "related_commit", length = 100)
    private String relatedCommit;

    @Column(name = "related_pr_url", columnDefinition = "TEXT")
    private String relatedPrUrl;

    @Column(name = "related_issue_url", columnDefinition = "TEXT")
    private String relatedIssueUrl;

    private Integer position = 0;
}
