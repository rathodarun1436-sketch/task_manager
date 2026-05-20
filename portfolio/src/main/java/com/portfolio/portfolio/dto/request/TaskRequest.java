package com.portfolio.portfolio.dto.request;

import com.portfolio.portfolio.entity.enums.TaskPriority;
import com.portfolio.portfolio.entity.enums.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record TaskRequest(
        @NotBlank(message = "Task title is required")
        @Size(max = 200, message = "Title must not exceed 200 characters")
        String title,

        String description,

        @NotNull(message = "Project ID is required")
        Long projectId,

        TaskStatus status,

        TaskPriority priority,

        Long assigneeId
) {}
