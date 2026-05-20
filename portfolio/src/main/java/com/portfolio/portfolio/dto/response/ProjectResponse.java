package com.portfolio.portfolio.dto.response;

import java.time.LocalDateTime;

public record ProjectResponse(
        Long id,
        String name,
        String description,
        String ownerUsername,
        LocalDateTime createdAt,
        long taskCount
) {}
