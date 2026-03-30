package com.example.backend.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ReportRequest {
    private Long reportedItemId;
    private Long reportedUserId;

    @NotBlank
    private String reason;
}
