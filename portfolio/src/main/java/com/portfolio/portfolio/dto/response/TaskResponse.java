package com.portfolio.portfolio.dto.response;

import java.time.LocalDateTime;

public record TaskResponse(
        Long id,
        String title,
        String description,
        String status,
        String priority,
        Long projectId,
        String projectName,
        String assigneeUsername,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {}
