package com.portfolio.portfolio.repository;

import com.portfolio.portfolio.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByOwnerUsername(String username);
    long countByOwnerId(Long ownerId);
}
