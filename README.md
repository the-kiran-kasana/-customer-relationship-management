# CRM Backend

REST API built with Node.js, Express, MongoDB and JWT.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and set your own `JWT_SECRET`
3. Start MongoDB
4. `npm run dev`

## APIs

| Method | URL | Description |
| --- | --- | --- | --- |
| POST | /api/auth/register  | Register employee (`name`, `email`, `password`) |
| POST | /api/auth/login  | Login, returns JWT token (`email`, `password`) |
| POST | /api/enquiries | Public enquiry form (`name`, `email`, `courseInterest`, optional `phone`) |
| GET | /api/enquiries/unclaimed  | All unclaimed enquiries |
| GET | /api/enquiries/claimed  | Enquiries claimed by the logged in employee |
| PATCH | /api/enquiries/:id/claim | Claim an enquiry |

For APIs that need login, send the header `Authorization: Bearer <token>`.
