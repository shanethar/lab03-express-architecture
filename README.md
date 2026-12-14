# Lab 03 - Express Middleware, Modular Routers and Static Files

**Name:** Shane Thar Kyaw
**Student ID:** 681103010
**Course:** 66-131217 Back-End Software Development

## Project Overview

A back-end server built with Node.js, Express.js and TypeScript. It demonstrates:

- **Middleware pipeline:** request logger, header and input validators, global error handler
- **Modular routing:** `express.Router()` split into `system` and `items` routers
- **Static file serving:** landing page served with `express.static()` at `/` and `/static`
- **Git and GitHub:** version control with a Public repository

## Installation and Run

```bash
npm install
npm run dev
```

The server runs at http://localhost:3000

To build and run the compiled version:

```bash
npm run build
npm start
```

## Project Structure

```
lab03-express-architecture/
├── public/
│   ├── index.html
│   └── styles.css
├── src/
│   ├── middlewares/
│   │   ├── logger.middleware.ts
│   │   ├── validator.middleware.ts
│   │   └── error.middleware.ts
│   ├── routes/
│   │   ├── system.routes.ts
│   │   └── items.routes.ts
│   ├── types/
│   │   └── item.types.ts
│   └── index.ts
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description | Header needed |
|---|---|---|---|
| GET | `/` | Landing page | - |
| GET | `/api/v1/system/health` | Server status, uptime and timestamp | - |
| GET | `/api/v1/system/error-test` | Triggers a demo 500 error | - |
| GET | `/api/v1/items` | List all items | - |
| GET | `/api/v1/items/:id` | Get one item (404 if not found) | - |
| POST | `/api/v1/items` | Add an item (201 Created) | `x-student-id` |
| DELETE | `/api/v1/items/:id` | Delete an item (404 if not found) | `x-student-id` |

### POST body example

```json
{ "name": "Mechanical Keyboard", "price": 2590 }
```

Validation rules: `name` must be a string with at least 2 characters, and `price` must be a number greater than 0.

### Error response format

```json
{
  "status": "error",
  "statusCode": 500,
  "message": "Demo server error",
  "path": "/api/v1/system/error-test",
  "timestamp": "2026-12-14T12:38:43.903Z"
}
```

## Verification Test Results

| ID | Request | Expected | Result |
|---|---|---|---|
| TC-01 | GET `/` (browser) | 200, page with CSS | Passed |
| TC-02 | GET `/api/v1/system/health` | 200, duration logged | Passed |
| TC-03 | GET `/api/v1/items` | 200, all items | Passed |
| TC-04 | POST `/api/v1/items` without header | 401 | Passed |
| TC-05 | POST with header and invalid body | 400 | Passed |
| TC-06 | POST with header and valid body | 201 | Passed |
| TC-07 | GET `/api/v1/system/error-test` | 500, JSON error | Passed |

## Verification Screenshots

### TC-01: Landing page
![TC-01](screenshoots/tc01.png)

### TC-02: Health check
![TC-02](screenshoots/tc02.png)

### TC-03: Get all items
![TC-03](screenshoots/tc03.png)

### TC-04: Missing header (401)
![TC-04](screenshoots/tc04.png)

### TC-05: Invalid body (400)
![TC-05](screenshoots/tc05.png)

### TC-06: Valid item (201)
![TC-06](screenshoots/tc06.png)

### TC-07: Error handler (500)
![TC-07](screenshoots/tc07.png)

## Technologies

Node.js, Express.js, TypeScript, tsx, Thunder Client, Git and GitHub