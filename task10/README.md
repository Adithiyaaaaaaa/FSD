# Task 10 - Student CRUD Application using Spring Boot

This project demonstrates a simple Student CRUD application with Spring Boot and JPA.

## Features
- Create student
- Read all students
- Read by ID
- Update student
- Delete student
- H2 in-memory database

## Run
```bash
cd task10
mvn clean spring-boot:run
```

## API endpoints
```text
POST   /students
GET    /students
GET    /students/{id}
PUT    /students/{id}
DELETE /students/{id}
```

## Example request body
```json
{
  "name": "Alice",
  "department": "CSE",
  "age": 21,
  "email": "alice@example.com"
}
```
