package com.fsd.task11.service;

import com.fsd.task11.entity.Student;
import com.fsd.task11.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {
    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> findByDepartment(String department) {
        return studentRepository.findByDepartment(department);
    }

    public List<Student> findByAge(int age) {
        return studentRepository.findByAge(age);
    }

    public List<Student> findByDepartmentSorted(String department) {
        return studentRepository.findByDepartment(department, Sort.by("age").ascending());
    }

    public Page<Student> findByDepartmentPaginated(String department, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("name").ascending());
        return studentRepository.findByDepartment(department, pageable);
    }
}
