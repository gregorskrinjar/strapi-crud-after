# strapi-crud-after

Strapi 5 TypeScript project for the "after design patterns" version of a master's thesis CRUD comparison.

It implements the same domain and seed dataset as `strapi-crud-before`:

- 100 customers
- 100 vehicles
- 100 notes

The CRUD functionality is intentionally equivalent to the before version, while the implementation adds controller-service separation, repository-like data access, DTO-style validation, mappers, consistent errors, request logging, lifecycle normalization, and custom search/sorted endpoints.

## Installation

```bash
npm install
```

This project uses SQLite for local development. The local database is stored in `.tmp/data.db`.

## Run The Project

```bash
npm run develop
```

Production-style start after a build:

```bash
npm run build
npm start
```

## Seed Data

```bash
npm run seed
```

The seed is deterministic and matches the before version:

- Customers: `Ime1` to `Ime100`, `Priimek1` to `Priimek100`, `uporabnik1@example.com` to `uporabnik100@example.com`
- Vehicles: repeating brands/models `Volkswagen Golf`, `Renault Clio`, `Toyota Corolla`, `Ford Focus`, `Skoda Octavia`
- VIN format: `VIN000000000000001`
- Registration format: `MB-001-AA`
- Notes: `Servis 1` to `Servis 100` with content `Menjava olja, diagnostika in pregled vozila.`

If all three collections already contain at least 100 records, the seed script skips creating duplicates.

## Response Format

Successful responses:

```json
{
  "success": true,
  "data": {}
}
```

Validation and handled errors:

```json
{
  "success": false,
  "message": "Customer validation failed.",
  "errors": ["email must be valid."]
}
```

## Endpoints

Customers:

- `GET /api/customers`
- `GET /api/customers/:documentId`
- `POST /api/customers`
- `PUT /api/customers/:documentId`
- `DELETE /api/customers/:documentId`
- `GET /api/customers/search?query=ime`
- `GET /api/customers/sorted?sortBy=createdAt&order=desc`

Vehicles:

- `GET /api/vehicles`
- `GET /api/vehicles/:documentId`
- `POST /api/vehicles`
- `PUT /api/vehicles/:documentId`
- `DELETE /api/vehicles/:documentId`
- `GET /api/vehicles/search?query=golf`
- `GET /api/vehicles/sorted?sortBy=year&order=desc`

Notes:

- `GET /api/notes`
- `GET /api/notes/:documentId`
- `POST /api/notes`
- `PUT /api/notes/:documentId`
- `DELETE /api/notes/:documentId`
- `GET /api/notes/search?query=servis`
- `GET /api/notes/sorted?sortBy=createdAt&order=desc`

## Example Postman Requests

Create customer:

```http
POST http://localhost:1337/api/customers
Content-Type: application/json
```

```json
{
  "data": {
    "firstName": "Ana",
    "lastName": "Novak",
    "email": "ana.novak@example.com",
    "phone": "040-111-222",
    "address": "Maribor"
  }
}
```

Create vehicle:

```http
POST http://localhost:1337/api/vehicles
Content-Type: application/json
```

```json
{
  "data": {
    "brand": "Volkswagen",
    "model": "Golf",
    "vin": "VINPOSTMAN000001",
    "registrationNumber": "MB-999-AA",
    "vehicleType": "osebno vozilo",
    "year": 2020,
    "customer": {
      "connect": ["customerDocumentId"]
    }
  }
}
```

Create note:

```http
POST http://localhost:1337/api/notes
Content-Type: application/json
```

```json
{
  "data": {
    "title": "Servis",
    "content": "Menjava olja in pregled vozila.",
    "customer": {
      "connect": ["customerDocumentId"]
    },
    "vehicle": {
      "connect": ["vehicleDocumentId"]
    }
  }
}
```

Search and sort:

```http
GET http://localhost:1337/api/customers/search?query=Ime1
GET http://localhost:1337/api/vehicles/search?query=golf
GET http://localhost:1337/api/notes/search?query=servis
GET http://localhost:1337/api/vehicles/sorted?sortBy=year&order=desc
```

## Applied Patterns

- Controller-Service pattern: controllers handle HTTP concerns; services handle application operations.
- Repository-like abstraction: `src/utils/document-repository.ts` wraps Strapi Document Service access.
- DTO-style validation: validators normalize and validate incoming `body.data` payloads before service calls.
- Mapper functions: mappers return consistent API response objects for each content type.
- Error handling layer: `src/utils/api-error.ts` centralizes `success` and `error` response shape.
- Middleware: `src/middlewares/request-logger.ts` logs API method, path, status, and duration.
- Lifecycle hooks: content-type lifecycle files normalize input before create/update.
- Custom endpoints: `/search` and `/sorted` provide explicit query use cases in addition to default Strapi filters.

## What Changed Compared To Before

The before version uses generated Strapi controllers, routes, and services directly. This after version keeps the same content model and CRUD behavior, but adds custom layers around Strapi:

- explicit controllers for response mapping and error handling
- services as the application boundary
- a reusable repository wrapper over Document Service
- validator files per domain
- mapper files per domain
- request logging middleware
- lifecycle normalization
- custom search and sorted endpoints

This improves modularity, maintainability, validation, response consistency, and extensibility. The tradeoff is a small possible performance overhead because requests pass through additional validation, mapping, and service/repository layers.
