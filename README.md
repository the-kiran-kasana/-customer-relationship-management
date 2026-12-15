# CRM Backend

REST API built with Node.js, Express, MongoDB and JWT.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and set your own `JWT_SECRET`
3. Start MongoDB
4. `npm run dev`

## APIs

| Method | URL | Login needed | Description |
| --- | --- | --- | --- |
| POST | /api/auth/register | No | Register employee (`name`, `email`, `password`) |
| POST | /api/auth/login | No | Login, returns JWT token (`email`, `password`) |
| POST | /api/enquiries | No | Public enquiry form (`name`, `email`, `courseInterest`, optional `phone`) |
| GET | /api/enquiries/unclaimed | Yes | All unclaimed enquiries |
| GET | /api/enquiries/claimed | Yes | Enquiries claimed by the logged in employee |
| PATCH | /api/enquiries/:id/claim | Yes | Claim an enquiry |

For APIs that need login, send the header `Authorization: Bearer <token>`.
