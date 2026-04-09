# Employee Salary API

## Features

- Employee CRUD
- Salary Calculation
- Salary Metrics

## TDD Approach

This project follows strict TDD:

1. Write failing test
2. Implement minimal code
3. Refactor

## Setup

```bash
npm install
npm test
npm run dev
```

## Endpoints

### Employees
- POST /employees
- GET /employees
- GET /employees/:id
- PUT /employees/:id
- DELETE /employees/:id

### Salary
- GET /salary/:id

### Metrics
- GET /metrics/country/:country
- GET /metrics/job/:jobTitle