# Task 8 - Spring Core Employee Management

This project demonstrates Spring Core IoC and Dependency Injection using annotation-based configuration.

## Features
- `@Component` for bean creation
- `@Autowired` for dependency injection
- `@Configuration` + `@ComponentScan` for configuration
- `BeanFactory` for retrieving beans
- In-memory employee storage

## Run
```bash
cd task8
mvn clean compile exec:java -Dexec.mainClass=com.fsd.task8.Main
```

If `exec-maven-plugin` is not available, run:
```bash
cd task8
mvn clean package
java -cp target/classes:$(mvn -q dependency:build-classpath -DincludeScope=runtime -Dmdep.outputFile=/tmp/classpath.txt && cat /tmp/classpath.txt) com.fsd.task8.Main
```

## Example output
```text
Spring IoC container created.
EmployeeService bean received EmployeeRepository via @Autowired.
Employee 1: Alice, Engineering, 85000.0
Employee 2: Bob, HR, 70000.0
```
