package com.fsd.task8;

import org.springframework.beans.factory.BeanFactory;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class Main {
    public static void main(String[] args) {
        BeanFactory beanFactory = new AnnotationConfigApplicationContext(AppConfig.class);

        EmployeeService employeeService = beanFactory.getBean(EmployeeService.class);

        employeeService.addEmployee(new Employee(1L, "Alice", "Engineering"));
        employeeService.addEmployee(new Employee(2L, "Bob", "HR"));

        System.out.println("Employees in memory:");
        employeeService.getAllEmployees().forEach(System.out::println);
    }
}
