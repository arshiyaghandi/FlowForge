package com.flowforge.modules.project.entity;

import com.flowforge.common.BaseEntity;
import com.flowforge.modules.auth.entity.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@Entity
@Table(name = "projects")
public class Project extends BaseEntity {

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "key", nullable = false, unique = true, length = 20)
    private String key;

    @Column(length = 50)
    private String status = "ACTIVE";

    @Column(length = 50)
    private String priority = "MEDIUM";

    private Integer progress = 0;

    @ElementCollection
    @CollectionTable(name = "project_tech_stack", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "tech")
    private List<String> techStack;

    @Column(name = "repository_url", columnDefinition = "TEXT")
    private String repositoryUrl;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;

    private LocalDate deadline;

    @Column(length = 20)
    private String color;

    @Column(length = 100)
    private String icon;
}
