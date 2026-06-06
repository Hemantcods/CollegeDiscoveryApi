# College Discovery Platform

A production-oriented College Discovery and Decision-Making Platform built with Next.js, TypeScript, Prisma, PostgreSQL, and Neon.

The platform helps students discover colleges, compare institutions, and receive personalized college recommendations based on exam rank and category.

## Features

### 1. College Listing & Search

* Search colleges by name or location
* Filter by:

  * State
  * College Type
  * Fee Range
  * Rating
* Pagination support
* Sorting by:

  * Rating
  * Fees (Ascending/Descending)
  * Name

### 2. College Detail Page

Detailed information for each college including:

* Overview
* Courses Offered
* Placement Statistics
* Student Reviews
* Exam Cutoffs

### 3. Compare Colleges

Compare 2–3 colleges side-by-side based on:

* Fees
* Ratings
* Placements
* Available Courses
* Location

### 4. College Predictor Tool

Students can enter:

* Exam Name
* Rank
* Category

The system recommends suitable colleges using historical cutoff data and provides:

* Recommended Colleges
* Match Strength

  * Strong
  * Moderate
  * Reach

---

## Tech Stack

### Frontend

* Next.js 15
* React
* TypeScript
* Tailwind CSS

### Backend

* Next.js Route Handlers
* TypeScript
* Zod Validation

### Database

* PostgreSQL
* Neon Database

### ORM

* Prisma ORM

### Deployment

* Vercel

---

## Architecture

```text
Next.js API Routes
        ↓
Service Layer
        ↓
Prisma ORM
        ↓
PostgreSQL (Neon)
```

---

## Project Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── colleges/
│   │   ├── compare/
│   │   └── predictor/
│   └── ...
│
├── lib/
│   ├── prisma.ts
│   ├── services/
│   └── validations/
│
└── components/

prisma/
├── schema.prisma
└── seed.ts
```

---

## API Endpoints

### GET /api/colleges

Retrieve colleges with search, filtering, sorting, and pagination.

Query Parameters:

```text
search
state
type
minFee
maxFee
minRating
sortBy
page
limit
```

Example:

```http
GET /api/colleges?search=iit&page=1&limit=10
```

---

### GET /api/colleges/[slug]

Retrieve complete details for a specific college.

Example:

```http
GET /api/colleges/iit-delhi
```

---

### POST /api/compare

Compare multiple colleges.

Request:

```json
{
  "slugs": [
    "iit-delhi",
    "iit-bombay"
  ]
}
```

---

### POST /api/predictor

Get college recommendations based on exam rank.

Request:

```json
{
  "examName": "JEE Main",
  "rank": 8500,
  "category": "General"
}
```

---

## Database Schema

Core Models:

* College
* Course
* Placement
* Review
* ExamCutoff

Relationships:

```text
College
├── Courses
├── Placements
├── Reviews
└── ExamCutoffs
```

---

## Local Setup

### Clone Repository

```bash
git clone https://github.com/Hemantcods/CollegeDiscoveryApi.git
cd CollegeDiscoveryApi
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
DATABASE_URL=your_neon_database_url
```

### Generate Prisma Client

```bash
npx prisma generate
```

### Apply Database Schema

```bash
npx prisma db push
```

### Seed Database

```bash
npx prisma db seed
```

### Run Development Server

```bash
npm run dev
```

Application will be available at:

```text
http://localhost:3000
```

---

## Deployment

### Vercel

1. Push code to GitHub
2. Import repository into Vercel
3. Configure environment variables
4. Deploy

Required Environment Variables:

```env
DATABASE_URL
```

---

## Future Improvements

* Authentication & Authorization
* Saved Colleges
* Saved Comparisons
* College Reviews Submission
* Discussion Forum / Q&A
* Advanced Recommendation Engine
* AI-Based Career Guidance
* Admin Dashboard
* Real College Dataset Integration

---

## Author

Hemant Yadav

B.Tech, Maharshi Dayanand University, Rohtak

Built as part of an AI Software Engineer Internship Assessment.
