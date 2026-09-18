package com.fsd.task9.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@Controller
public class EmployeeController {

    @GetMapping("/")
    public String showEmployees(Model model) {
        List<String> employees = List.of("Alice", "Bob", "Charlie");
        model.addAttribute("employees", employees);
        return "employees";
    }
}
