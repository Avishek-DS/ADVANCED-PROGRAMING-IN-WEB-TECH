# User Registration API (NestJS Lab Task 3: Validation)

## Student Details

| SL |     Name    | Student ID | Section |
|----|-------------|------------|---------|
| 34 | Avishek Saha| 23-54508-3 |   E     |

## What this project does
`POST /users/register` accepts user data, validates it with a DTO (`class-validator`) and a global `ValidationPipe`, and returns a success message. Invalid data is rejected with `400 Bad Request` before it reaches the controller. The password is never returned.

## Files to check
| Requirement | File |
|-------------|------|
| DTO and validation decorators | `src/modules/users/dto/create-user.dto.ts` |
| Global ValidationPipe | `src/main.ts` |
| Controller and POST endpoint | `src/modules/users/users.controller.ts` |

## Validation rules
| Field | Rule |
|-------|------|
| fullName | Required string, minimum 3 characters |
| email | Required, valid email |
| password | At least 8 characters with uppercase, lowercase, number and special character |
| age | Required integer from 18 to 60 |
| phone | Required, exactly 11 digits starting with 01 |
| accountType | `student` or `teacher` |
| address | Optional; if given, minimum 10 characters |

## Setup
1. Copy `.env.example` to `.env` and set your PostgreSQL password in `DB_PASSWORD` (the boilerplate connects to the default `postgres` database on startup; no tables are needed).
2. Run:
   ```bash
   npm install
   npm run start:dev
   ```
3. Server: `http://localhost:5001`

## Postman tests
URL: `POST http://localhost:5001/users/register`

| # | Condition | Change from the valid body | Expected |
|---|-----------|---------------------------|----------|
| 1 | All fields valid | none | 201 Created |
| 2 | Invalid email | `"email": "invalidemail"` | 400 Bad Request |
| 3 | Weak password | `"password": "12345678"` | 400 Bad Request |
| 4 | Age below 18 | `"age": 15` | 400 Bad Request |
| 5 | Unexpected property | add `"isAdmin": true` | 400 Bad Request |

Valid body:
```json
{
  "fullName": "Rahim Ahmed",
  "email": "rahim@gmail.com",
  "password": "Rahim@123",
  "age": 22,
  "phone": "01712345678",
  "accountType": "student",
  "address": "Dhaka, Bangladesh"
}
```

Screenshots are in the `screenshots/` folder.
