package com.portfolio.portfolio.controller;

import com.portfolio.portfolio.dto.request.ProjectRequest;
import com.portfolio.portfolio.dto.response.ProjectResponse;
import com.portfolio.portfolio.entity.User;
import com.portfolio.portfolio.service.ProjectService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
@Tag(name = "Projects", description = "Project management — requires JWT")
@SecurityRequirement(name = "Bearer Authentication")
public class ProjectController {

    private final ProjectService projectService;

    @GetMapping
    @Operation(summary = "List all projects")
    public ResponseEntity<List<ProjectResponse>> getAll() {
        return ResponseEntity.ok(projectService.getAllProjects());
    }

    @GetMapping("/my")
    @Operation(summary = "List projects owned by the current user")
    public ResponseEntity<List<ProjectResponse>> getMine(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(projectService.getMyProjects(user.getUsername()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a project by ID")
    public ResponseEntity<ProjectResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(projectService.getById(id));
    }

    @PostMapping
    @Operation(summary = "Create a new project")
    public ResponseEntity<ProjectResponse> create(
            @Valid @RequestBody ProjectRequest request,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(projectService.create(request, user.getUsername()));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a project (owner only)")
    public ResponseEntity<ProjectResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody ProjectRequest request,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(projectService.update(id, request, user.getUsername()));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a project (owner only)")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ResponseEntity<Void> delete(@PathVariable Long id, @AuthenticationPrincipal User user) {
        projectService.delete(id, user.getUsername());
        return ResponseEntity.noContent().build();
    }
}
