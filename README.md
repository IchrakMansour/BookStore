# Online Bookstore

A full-stack web application for an online bookstore built with React (TypeScript) and Spring Boot (Java 17).

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Running Tests](#running-tests)
- [API Documentation](#api-documentation)
- [Architecture](#architecture)

## Features

- **User Authentication**: Register and login with JWT-based authentication
- **Book Browsing**: View all available books with search functionality
- **Shopping Cart**: Add books to cart, modify quantities, and remove items
- **Checkout Process**: Review order summary and place orders
- **Order History**: View past orders and order details

## Tech Stack

### Backend
- Java 17
- Spring Boot 3.2
- Spring Security with JWT
- Spring Data JPA
- H2 Database (in-memory)
- Maven
- JUnit 5 & Mockito (testing)

### Frontend
- React 18
- TypeScript
- React Router v6
- Axios
- Context API (state management)
- Jest & React Testing Library (testing)

## Project Structure

```
online-bookstore/
├── backend/                      # Spring Boot application
│   ├── src/main/java/com/bookstore/
│   │   ├── config/               # Security & CORS configuration
│   │   ├── controller/           # REST controllers
│   │   ├── dto/                  # Data Transfer Objects
│   │   ├── exception/            # Custom exceptions & handlers
│   │   ├── model/                # JPA entities
│   │   ├── repository/           # Data repositories
│   │   └── service/              # Business logic
│   ├── src/test/java/            # Unit & integration tests
│   └── pom.xml
├── frontend/                     # React application
│   ├── src/
│   │   ├── components/           # Reusable UI components
│   │   ├── context/              # React Context providers
│   │   ├── pages/                # Page components
│   │   ├── services/             # API service layer
│   │   ├── types/                # TypeScript interfaces
│   │   └── __tests__/            # Component tests
│   └── package.json
└── README.md
```

## Prerequisites

Before running the application, ensure you have the following installed:

- **Java 17** or higher
- **Maven 3.6+**
- **Node.js 18+** and **npm 9+**

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

The backend server will start at `http://localhost:8080`

#### H2 Console (Development)

Access the H2 database console at: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:file:./data/bookstoredb`
- Username: `sa`
- Password: (leave empty)

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend application will start at `http://localhost:3000`

## Running Tests

### Backend Tests

```bash
cd backend
mvn test
```

### Frontend Tests

```bash
cd frontend
npm test
```

To run tests with coverage:
```bash
npm test -- --coverage
```

## API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |

**Register Request:**
```json
{
  "email": "demotest@bookstore.com",
  "password": "Demotest@123",
  "name": "Demo Test"
}
```

**Login Request:**
```json
{
  "email": "demotest@bookstore.com",
  "password": "Demotest@123"
}
```

**Auth Response:**
```json
{
  "token": "jwt-token-here",
  "email": "demotest@bookstore.com",
  "name": "Demotest@123"
}
```

### Book Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/books` | Get all books | No |
| GET | `/api/books/{id}` | Get book by ID | No |
| GET | `/api/books/search?title={title}` | Search by title | No |

### Cart Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/cart` | Get user's cart | Yes |
| POST | `/api/cart/items` | Add item to cart | Yes |
| PUT | `/api/cart/items/{id}` | Update quantity | Yes |
| DELETE | `/api/cart/items/{id}` | Remove item | Yes |
| DELETE | `/api/cart` | Clear cart | Yes |

**Add to Cart Request:**
```json
{
  "bookId": 1,
  "quantity": 2
}
```

### Order Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/orders` | Create order from cart | Yes |
| GET | `/api/orders` | Get user's orders | Yes |
| GET | `/api/orders/{id}` | Get order details | Yes |

## Architecture

### Backend Architecture

The backend follows a layered architecture:

1. **Controller Layer**: Handles HTTP requests and responses
2. **Service Layer**: Contains business logic
3. **Repository Layer**: Data access using Spring Data JPA
4. **Model Layer**: JPA entities representing database tables

### Security

- JWT (JSON Web Token) based authentication
- Passwords are encrypted using BCrypt
- CORS configured for frontend origin
- Protected endpoints require valid JWT in Authorization header

### Frontend Architecture

The frontend uses a component-based architecture with:

1. **Context Providers**: AuthContext and CartContext for global state
2. **Service Layer**: API calls abstracted into service functions
3. **Protected Routes**: Routes requiring authentication
4. **Reusable Components**: BookCard, CartItem, Navbar, etc.

## Sample Data

The application comes pre-loaded with sample books including:
- Clean Code by Robert C. Martin
- The Pragmatic Programmer by David Thomas
- Design Patterns by Gang of Four
- And more...

## Development Notes

### TDD Approach

This project was developed following Test-Driven Development practices:
1. Write failing tests first
2. Implement code to pass tests
3. Refactor while keeping tests green

### Error Handling

- Backend uses `@RestControllerAdvice` for global exception handling
- Frontend uses Axios interceptors for consistent error handling
- Proper HTTP status codes (200, 201, 400, 404, 401)


