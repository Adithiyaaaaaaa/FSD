# Task 13 - Exception Handling & Validation

This task extends the Product API with validation and global exception handling.

## Run
```bash
cd task13
mvn clean spring-boot:run
```

## Validation rules
- `name` must not be blank
- `description` must not be blank
- `price` must be positive
- `quantity` must be at least 0
- `category` must not be blank

## Example POST request
```json
{
  "name": "Wireless Mouse",
  "description": "Bluetooth mouse",
  "price": 49.99,
  "category": "Accessories",
  "quantity": 12
}
```

## Example invalid request
```json
{
  "name": "",
  "description": "",
  "price": -10,
  "category": "",
  "quantity": -1
}
```

## Example curl commands
```bash
curl -X POST http://localhost:8080/products -H "Content-Type: application/json" -d '{"name":"Wireless Mouse","description":"Bluetooth mouse","price":49.99,"category":"Accessories","quantity":12}'
curl -X POST http://localhost:8080/products -H "Content-Type: application/json" -d '{"name":"","description":"","price":-1,"category":"","quantity":-2}'
```
