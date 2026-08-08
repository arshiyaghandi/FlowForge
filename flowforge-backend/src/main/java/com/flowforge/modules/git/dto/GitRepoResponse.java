package com.flowforge.modules.git.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class GitRepoResponse {
    private String id;
    private String name;
    private String fullName;
    private String url;
    private String branch;
    private String provider;
}
