package com.flowforge.modules.analytics.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class ProductivityResponse {
    private List<String> labels;
    private List<Integer> series;
}
