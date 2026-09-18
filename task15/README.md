# Task 15 - Service Registry & Discovery using Eureka

This task creates a Spring Cloud Netflix Eureka setup with:
- Eureka Server
- Employee Service
- Department Service

## Architecture
```text
Eureka Server (8761)
      /        \
     /          \
 Employee      Department
  Service 8081  Service 8082
```

## Start Eureka server
```bash
cd task15/eureka-server
mvn clean spring-boot:run
```

## Start Employee service
```bash
cd task15/employee-service
mvn clean spring-boot:run
```

## Start Department service
```bash
cd task15/department-service
mvn clean spring-boot:run
```

## Eureka dashboard
```text
http://localhost:8761
```

## Why not hard-code URLs?
Hard-coded URLs make services tightly coupled and fragile. Service discovery allows the registry to locate each service dynamically.

## Example endpoints
```text
Employee service: http://localhost:8081/employees
Department service: http://localhost:8082/departments
```
