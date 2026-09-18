package com.fsd.department.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/departments")
public class DepartmentController {

    @GetMapping
    public List<Map<String, Object>> getDepartments() {
        return List.of(
                Map.of("id", 101, "name", "Engineering"),
                Map.of("id", 102, "name", "HR")
        );
    }
}
