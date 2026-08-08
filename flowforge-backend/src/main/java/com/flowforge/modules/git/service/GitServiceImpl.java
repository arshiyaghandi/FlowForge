package com.flowforge.modules.git.service;

import com.flowforge.modules.git.dto.*;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class GitServiceImpl implements GitService {

    @Override
    public List<GitRepoResponse> getRepos() {
        return List.of(
            GitRepoResponse.builder()
                .id("repo-1")
                .name("flowforge-backend")
                .fullName("flowforge/flowforge-backend")
                .url("https://github.com/flowforge/flowforge-backend")
                .branch("main")
                .provider("GITHUB")
                .build()
        );
    }

    @Override
    public List<CommitResponse> getCommits(String repoId) {
        return List.of(
            CommitResponse.builder()
                .sha("1a2b3c4d")
                .message("Initial commit")
                .author("dev")
                .date(LocalDateTime.now())
                .url("https://github.com/flowforge/flowforge-backend/commit/1a2b3c4d")
                .build()
        );
    }

    @Override
    public List<BranchResponse> getBranches(String repoId) {
        return List.of(
            BranchResponse.builder()
                .name("main")
                .isDefault(true)
                .lastCommit("1a2b3c4d")
                .build()
        );
    }

    @Override
    public List<PullRequestResponse> getPullRequests(String repoId) {
        return List.of(
            PullRequestResponse.builder()
                .number(1)
                .title("Add user authentication")
                .status("OPEN")
                .author("dev")
                .createdAt(LocalDateTime.now())
                .url("https://github.com/flowforge/flowforge-backend/pull/1")
                .build()
        );
    }

    @Override
    public Object getStats(String repoId) {
        return "{}";
    }
}
