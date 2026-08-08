package com.flowforge.modules.sprint.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BurndownDataPoint {
    private LocalDate date;
    private Integer remainingPoints;
    private Integer idealPoints;
}
