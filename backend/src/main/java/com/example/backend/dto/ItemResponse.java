package com.example.backend.dto;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ItemResponse {
    private Long id;
    private String title;
    private String description;
    private String category;
    private BigDecimal price;
    private String imageUrl;
    private Long sellerId;
    private String sellerName;
    private LocalDateTime createdAt;
}
