package com.example.backend.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class TransactionRequest {
    @NotNull
    private Long itemId;
    @NotNull
    private Long sellerId;
}
