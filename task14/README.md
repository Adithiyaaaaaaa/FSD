# Task 14 - Microservices Architecture

This task demonstrates a simple microservices design based on two independent Spring Boot services:
- `employee-service`
- `department-service`

## Why microservices?
A monolith contains all features in one application. Microservices split responsibilities into separate services. Each service is small, has a clear responsibility, and can be deployed independently.

## Key principles demonstrated
- Loose coupling
- Single Responsibility Principle (SRP)
- Independent deployment
- Clear boundary between services

## Run employee-service
```bash
cd task14/employee-service
mvn clean spring-boot:run
```

## Run department-service
```bash
cd task14/department-service
mvn clean spring-boot:run
```

## Example endpoints
```text
Employee service: http://localhost:8081/employees
Department service: http://localhost:8082/departments
```
