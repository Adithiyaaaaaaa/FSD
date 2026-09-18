# Task 11 - Spring Data JPA Data Access Layer

This project demonstrates Spring Data JPA repository features such as custom query methods, sorting, and pagination.

## Features
- `JpaRepository`
- custom derived query methods
- sorting by age or name
- pagination
- H2 database

## Run
```bash
cd task11
mvn clean spring-boot:run
```

## Example endpoints
```text
GET /students
GET /students/department/{department}
GET /students/age/{age}
GET /students/sorted
GET /students/page?page=0&size=3
```

## Example request
```bash
curl "http://localhost:8080/students/department/CSE"
```
