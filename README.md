# Personal Portfolio Management System (Express.js)

## 1. Student Information
- Name: Ali Tulindinov
- Group: SE-2511

## 2. Objective
The objective of this assignment is to build a backend REST API using Node.js and Express.js for managing personal portfolio profiles with MVC architecture, modular routing, custom middleware, and centralized error handling.

## 3. Project Implementation

### Step 1. Project Setup
Initialized a Node.js project (`npm init -y`), installed Express (`npm install express`), configured the `start` script in `package.json`, and added `node_modules/` to `.gitignore`.

### Step 2. MVC Architecture
Separated the application into distinct layers:
- `models/profileModel.js` — stores profile objects in an in-memory array and provides CRUD functions.
- `controllers/profileController.js` — handles HTTP requests, validates profile IDs, calls model methods, and returns JSON responses.
- `routes/profileRoutes.js` — defines modular endpoints using `express.Router()`.
- `app.js` — sets up the Express server on port 3000, mounts routes, and connects middleware.

### Step 3. Middleware and Error Handling
- `middleware/logger.js` — logs the HTTP method, URL, status code, and response time for each request.
- `middleware/validateProfile.js` — validates required fields (`name`, `email`, `title`, `bio`) before creating or updating a profile and returns `400 Bad Request` on invalid input.
- Added `404 Not Found` handling for nonexistent profiles and unknown routes, as well as centralized `500 Internal Server Error` middleware in `app.js`.

## 4. How to Run
```bash
npm install
npm start
```
The server runs at `http://localhost:3000`.

## 5. API Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/profiles` | Retrieve all profiles |
| GET | `/api/profiles/:id` | Retrieve a specific profile by ID |
| POST | `/api/profiles` | Create a new profile |
| PUT | `/api/profiles/:id` | Update an existing profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

## 6. Postman Testing Screenshots

### GET All Profiles (200 OK)
![GET all profiles](screenshots/get-all.png)

### GET Profile by ID (200 OK)
![GET profile by id](screenshots/get-one.png)

### POST Create Profile (201 Created)
![POST create profile](screenshots/post-create.png)

### PUT Update Profile (200 OK)
![PUT update profile](screenshots/put-update.png)

### DELETE Profile (200 OK)
![DELETE profile](screenshots/delete-profile.png)

### Validation Error (400 Bad Request)
![Validation error](screenshots/error-400.png)

### Not Found Error (404 Not Found)
![Not found error](screenshots/error-404.png)

## 7. Summary
In this assignment, I learned how to organize an Express.js application using the MVC pattern, connect modular routes with `express.Router()`, create custom logging and validation middleware, handle 400/404/500 errors in JSON format, and test all endpoints with Postman.