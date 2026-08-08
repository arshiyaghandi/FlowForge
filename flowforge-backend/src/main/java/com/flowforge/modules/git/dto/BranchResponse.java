package com.flowforge.modules.git.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class BranchResponse {
    private String name;
    private boolean isDefault;
    private String lastCommit;
}
