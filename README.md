# Support Ticket System

A responsive support ticket system built with Next.js, React, Tailwind CSS, and MySQL.

## Features

- Public ticket submission page with validation
- MySQL-backed ticket APIs
- Admin login backed by a seeded database user
- Protected admin dashboard for ticket listing, filtering, and status updates

## Setup

1. Install dependencies:

   ```powershell
   npm.cmd install
   ```

2. Create an environment file:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Update `.env.local`:

   ```env
   DATABASE_URL=mysql://root:password@localhost:3306/ticket_system
   ADMIN_SESSION_SECRET=replace-with-a-long-random-string
   ```

4. Create the database tables and seed the admin account:

   ```sql
   SOURCE scripts/schema.sql;
   ```

5. Start the app:

   ```powershell
   npm.cmd run dev
   ```

## Admin Login

- Email: `admin@ticketsystem.local`
- Password: `Admin@123`

## API Endpoints

- `POST /api/tickets`
- `GET /api/tickets`
- `GET /api/tickets/:id`
- `PUT /api/tickets/:id/status`
- `POST /api/auth/login`
- `POST /api/auth/logout`

`GET` and `PUT` admin ticket routes require a valid admin session cookie.

## Recording Outline

- Explain the `tickets` schema and why enums were used for priority and status
- Walk through the public form validation and `POST /api/tickets` integration
- Show the admin login flow and protected dashboard
- Demonstrate filters, status updates, and assumptions
