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

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public List<Student> getStudentsByDepartment(String department) {
        return studentRepository.findByDepartment(department);
    }

    public List<Student> getStudentsByAge(int age) {
        return studentRepository.findByAge(age);
    }

    public List<Student> getStudentsSorted() {
        return studentRepository.findAll(Sort.by("age").ascending());
    }

    public Page<Student> getStudentsPage(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("name").ascending());
        return studentRepository.findAll(pageable);
    }

    public List<Student> getStudentsByDepartmentSorted(String department) {
        return studentRepository.findByDepartment(department, Sort.by("age").ascending());
    }
}
