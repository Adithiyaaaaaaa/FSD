# Task 9 - Spring MVC Application

This is a basic Spring MVC application that displays employees using annotation-based configuration.

## Features
- `@Controller`
- `@GetMapping`
- model-based page rendering using Thymeleaf
- in-memory employee data

## Run
```bash
cd task9
mvn clean spring-boot:run
```

## Access in browser
```text
http://localhost:8080/employees
http://localhost:8080/employees/1
```

## Example page output
The page shows employee details from the in-memory list.
