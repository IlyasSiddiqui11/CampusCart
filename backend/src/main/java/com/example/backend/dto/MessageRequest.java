package com.example.backend.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class MessageRequest {
    @NotNull
    private Long receiverId;

    @NotBlank
    private String message;
}
