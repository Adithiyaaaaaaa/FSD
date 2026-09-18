# Task 12 - Product Management REST API

This project exposes REST endpoints for product management.

## Run
```bash
cd task12
mvn clean spring-boot:run
```

## Endpoints
```text
GET    /products
GET    /products/{id}
POST   /products
PUT    /products/{id}
DELETE /products/{id}
```

## Example POST request
```json
{
  "name": "Laptop",
  "description": "Gaming laptop",
  "price": 999.99,
  "category": "Electronics",
  "quantity": 10
}
```

## Example curl commands
```bash
curl http://localhost:8080/products
curl -X POST http://localhost:8080/products -H "Content-Type: application/json" -d '{"name":"Laptop","description":"Gaming laptop","price":999.99,"category":"Electronics","quantity":10}'
curl http://localhost:8080/products/1
curl -X PUT http://localhost:8080/products/1 -H "Content-Type: application/json" -d '{"name":"Laptop Pro","description":"Updated gaming laptop","price":1099.99,"category":"Electronics","quantity":8}'
curl -X DELETE http://localhost:8080/products/1
```
