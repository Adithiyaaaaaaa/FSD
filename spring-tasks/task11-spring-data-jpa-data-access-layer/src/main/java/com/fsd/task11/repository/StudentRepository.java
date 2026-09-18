package com.fsd.task11.repository;

import com.fsd.task11.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByDepartment(String department);
    List<Student> findByAge(int age);
    List<Student> findByDepartment(String department, Sort sort);
    Page<Student> findByDepartment(String department, Pageable pageable);
}
