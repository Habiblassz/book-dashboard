Create a file named README.md in your root folder and paste this content:

Markdown
# Full-Stack Book Dashboard

A modern, full-stack application for managing a personal library. Built with a **NestJS** GraphQL backend and a **React** (Vite) frontend, featuring secure authentication via **Auth0** and a persistent **SQLite** database.

## Tech Stack

### Backend
* **Framework:** NestJS (Node.js)
* **API:** GraphQL (Apollo Server)
* **Database:** SQLite (via Prisma ORM)
* **Authentication:** Passport.js & Auth0 (JWT)
* **Language:** TypeScript

### Frontend
* **Framework:** React (Vite)
* **UI Library:** Chakra UI
* **Data Fetching:** Apollo Client
* **Authentication:** Auth0 React SDK
* **Language:** TypeScript

---

## Prerequisites

Ensure you have the following installed on your machine:
* **Node.js** (v18 or higher)
* **npm** (Node Package Manager)

---

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <https://github.com/Habiblassz/book-dashboard.git>
cd book-dashboard
2. Backend Setup

Navigate to the backend folder and install dependencies:

Bash
cd backend
npm install
Configure Environment Variables: Create a .env file in the backend/ directory:

Bash
# backend/.env
DATABASE_URL="file:./dev.db"
AUTH0_DOMAIN=dev-your-domain.us.auth0.com  # (No https://)
AUTH0_AUDIENCE=[https://book-dashboard.com](https://book-dashboard.com)   # (Your API Identifier)
Initialize the Database:

Bash
npx prisma migrate dev --name init
Start the Backend:

Bash
npm run start:dev
The server will start at http://localhost:3000.

GraphQL Playground: http://localhost:3000/graphql (only available if authenticated or plugin enabled)

3. Frontend Setup

Open a new terminal, navigate to the frontend folder, and install dependencies:

Bash
cd frontend
npm install
Configure Environment Variables: Create a .env file in the frontend/ directory:

Bash
# frontend/.env
VITE_AUTH0_DOMAIN=dev-your-domain.us.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id-here
VITE_AUTH0_AUDIENCE=[https://book-dashboard.com](https://book-dashboard.com)
VITE_API_URL=http://localhost:3000/graphql
Start the Frontend:

Bash
npm run dev
The application will be available at http://localhost:5173.

How to Use
Log In: Open the frontend (http://localhost:5173). You will be prompted to log in via Auth0.

View Books: Once authenticated, you will see a list of books fetched from the backend.

Add a Book: Click the "+ Add Book" button to open the modal. Fill in the name and description.

Edit/Delete: Use the icons in the table row to update or remove a book.

Logout: Click the Logout button to clear your session.

Project Structure
Plaintext
book-dashboard/
├── backend/                # NestJS Server
│   ├── src/
│   │   ├── auth/           # Auth0 & JWT Strategy
│   │   ├── books/          # GraphQL Resolvers & Services
│   │   ├── prisma/         # Database Connection
│   │   └── app.module.ts   # Main Module Config
│   └── prisma/
│       └── schema.prisma   # Database Schema
│
└── frontend/               # React Client
    ├── src/
    │   ├── components/     # UI Components (BookForm, BookTable)
    │   ├── graphql/        # Queries & Mutations
    │   ├── App.tsx         # Main Layout & Auth Logic
    │   └── main.tsx        # Providers (Apollo, Chakra, Auth0)
Security Features
JWT Validation: The backend validates Access Tokens using jwks-rsa to ensure requests come from authenticated users.

Guards: GqlAuthGuard protects GraphQL mutations and queries.

Environment Variables: Sensitive keys are stored in .env files and strictly excluded from Git.

Contributing
Fork the repository.

Create a feature branch (git checkout -b feat/new-feature).

Commit your changes (git commit -m 'feat: add new feature').

Push to the branch (git push origin feat/new-feature).

Open a Pull Request.