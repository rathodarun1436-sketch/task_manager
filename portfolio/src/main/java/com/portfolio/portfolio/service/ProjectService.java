package com.portfolio.portfolio.service;

import com.portfolio.portfolio.dto.request.ProjectRequest;
import com.portfolio.portfolio.dto.response.ProjectResponse;
import com.portfolio.portfolio.entity.Project;
import com.portfolio.portfolio.entity.User;
import com.portfolio.portfolio.exception.ResourceNotFoundException;
import com.portfolio.portfolio.repository.ProjectRepository;
import com.portfolio.portfolio.repository.TaskRepository;
import com.portfolio.portfolio.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;
    private final TaskRepository taskRepository;

    @Transactional(readOnly = true)
    public List<ProjectResponse> getAllProjects() {
        return projectRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ProjectResponse getById(Long id) {
        return projectRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Project", id));
    }

    @Transactional(readOnly = true)
    public List<ProjectResponse> getMyProjects(String username) {
        return projectRepository.findByOwnerUsername(username).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public ProjectResponse create(ProjectRequest request, String ownerUsername) {
        User owner = userRepository.findByUsername(ownerUsername)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + ownerUsername));

        Project project = Project.builder()
                .name(request.name())
                .description(request.description())
                .owner(owner)
                .build();

        return toResponse(projectRepository.save(project));
    }

    @Transactional
    public ProjectResponse update(Long id, ProjectRequest request, String username) {
        Project project = getProjectOrThrow(id);
        assertOwner(project, username);
        project.setName(request.name());
        project.setDescription(request.description());
        return toResponse(projectRepository.save(project));
    }

    @Transactional
    public void delete(Long id, String username) {
        Project project = getProjectOrThrow(id);
        assertOwner(project, username);
        projectRepository.delete(project);
    }

    private Project getProjectOrThrow(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", id));
    }

    private void assertOwner(Project project, String username) {
        if (!project.getOwner().getUsername().equals(username)) {
            throw new AccessDeniedException("You are not the owner of this project");
        }
    }

    private ProjectResponse toResponse(Project p) {
        long taskCount = taskRepository.countByProjectId(p.getId());
        return new ProjectResponse(p.getId(), p.getName(), p.getDescription(),
                p.getOwner().getUsername(), p.getCreatedAt(), taskCount);
    }
}
