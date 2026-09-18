package com.fsd.task8;

import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
public class EmployeeRepository {
    private final Map<Long, Employee> employeeStore = new HashMap<>();

    public void save(Employee employee) {
        employeeStore.put(employee.getId(), employee);
    }

    public List<Employee> findAll() {
        return new ArrayList<>(employeeStore.values());
    }
}
