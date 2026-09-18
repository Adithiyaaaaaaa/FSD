package com.fsd.department.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/departments")
public class DepartmentController {

    private final List<Map<String, Object>> departments = List.of(
            Map.of("id", 101, "name", "Engineering"),
            Map.of("id", 102, "name", "HR")
    );

    @GetMapping
    public List<Map<String, Object>> getDepartments() {
        return departments;
    }

    @GetMapping("/{id}")
    public Map<String, Object> getDepartment(@PathVariable int id) {
        return departments.stream()
                .filter(dept -> ((Number) dept.get("id")).intValue() == id)
                .findFirst()
                .orElse(Map.of("id", id, "name", "Department not found"));
    }
}
