package com.flowforge.modules.git.service;

import com.flowforge.modules.git.dto.*;
import java.util.List;

public interface GitService {
    List<GitRepoResponse> getRepos();
    List<CommitResponse> getCommits(String repoId);
    List<BranchResponse> getBranches(String repoId);
    List<PullRequestResponse> getPullRequests(String repoId);
    Object getStats(String repoId);
}
