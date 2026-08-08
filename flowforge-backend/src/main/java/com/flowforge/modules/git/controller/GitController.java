package com.flowforge.modules.git.controller;

import com.flowforge.common.ApiResponse;
import com.flowforge.modules.git.dto.*;
import com.flowforge.modules.git.service.GitService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/git")
@RequiredArgsConstructor
public class GitController {

    private final GitService gitService;

    @GetMapping("/repos")
    public ResponseEntity<ApiResponse<List<GitRepoResponse>>> getRepos() {
        return ResponseEntity.ok(ApiResponse.success(gitService.getRepos()));
    }

    @GetMapping("/repos/{id}/commits")
    public ResponseEntity<ApiResponse<List<CommitResponse>>> getCommits(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.success(gitService.getCommits(id)));
    }

    @GetMapping("/repos/{id}/branches")
    public ResponseEntity<ApiResponse<List<BranchResponse>>> getBranches(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.success(gitService.getBranches(id)));
    }

    @GetMapping("/repos/{id}/prs")
    public ResponseEntity<ApiResponse<List<PullRequestResponse>>> getPullRequests(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.success(gitService.getPullRequests(id)));
    }

    @GetMapping("/repos/{id}/stats")
    public ResponseEntity<ApiResponse<Object>> getStats(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.success(gitService.getStats(id)));
    }
}
