package com.fsd.task8;

import org.springframework.beans.factory.BeanFactory;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class Main {
    public static void main(String[] args) {
        System.out.println("Spring IoC container created.");

        BeanFactory beanFactory = new AnnotationConfigApplicationContext(AppConfig.class);
        EmployeeService employeeService = beanFactory.getBean(EmployeeService.class);

        employeeService.addEmployee(new Employee(1, "Alice", "Engineering", 85000));
        employeeService.addEmployee(new Employee(2, "Bob", "HR", 70000));

        System.out.println("All employees:");
        for (Employee employee : employeeService.getAllEmployees()) {
            System.out.println(employee);
        }

        Employee found = employeeService.findEmployeeById(2);
        System.out.println("Found employee by ID: " + found);
    }
}
