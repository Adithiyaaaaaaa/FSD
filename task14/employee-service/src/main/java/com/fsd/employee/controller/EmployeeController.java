package com.fsd.employee.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/employees")
public class EmployeeController {

    private final List<Map<String, Object>> employees = List.of(
            Map.of("id", 1, "name", "Alice", "departmentId", 101),
            Map.of("id", 2, "name", "Bob", "departmentId", 102)
    );

    @GetMapping
    public List<Map<String, Object>> getEmployees() {
        return employees;
    }

    @GetMapping("/{id}")
    public Map<String, Object> getEmployee(@PathVariable int id) {
        return employees.stream()
                .filter(emp -> ((Number) emp.get("id")).intValue() == id)
                .findFirst()
                .orElse(Map.of("id", id, "name", "Not Found", "departmentId", null));
    }
}
