package com.flowforge.modules.git.entity;

import com.flowforge.common.BaseEntity;
import com.flowforge.modules.auth.entity.User;
import com.flowforge.modules.project.entity.Project;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "git_integrations")
public class GitIntegration extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id")
    private Project project;

    @Column(nullable = false, length = 50)
    private String provider;

    @Column(name = "repo_full_name", length = 500)
    private String repoFullName;

    @Column(name = "repo_url", columnDefinition = "TEXT")
    private String repoUrl;

    @Column(name = "access_token_encrypted", columnDefinition = "TEXT")
    private String accessTokenEncrypted;

    @Column(name = "default_branch")
    private String defaultBranch = "main";

    @Column(name = "is_active")
    private boolean isActive = true;

    @Column(name = "last_synced_at")
    private LocalDateTime lastSyncedAt;
}
