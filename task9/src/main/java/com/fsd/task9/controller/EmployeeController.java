package com.fsd.task9.controller;

import com.fsd.task9.employee.Employee;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;

@Controller
@RequestMapping("/employees")
public class EmployeeController {

    private final List<Employee> employeeList = List.of(
            new Employee(1, "Alice", "Engineering", 85000),
            new Employee(2, "Bob", "HR", 70000),
            new Employee(3, "Charlie", "Finance", 76000)
    );

    @GetMapping
    public String getEmployees(Model model) {
        model.addAttribute("employees", employeeList);
        return "employees";
    }

    @GetMapping("/{id}")
    public String getEmployeeById(@PathVariable int id, Model model) {
        Employee employee = employeeList.stream()
                .filter(e -> e.getId() == id)
                .findFirst()
                .orElse(null);

        model.addAttribute("employee", employee);
        return "employee-details";
    }
}
