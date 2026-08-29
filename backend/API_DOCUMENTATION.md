# SkillMate Backend API Documentation

## Base URL

- Local: http://localhost:5000/api

## Authentication

Most protected endpoints require a JWT token in the Authorization header:

- Authorization: Bearer <token>

Alternatively, the token can be sent as an HttpOnly cookie named `token`.

## Endpoints

### Auth

#### POST /auth/register
- Register a new user
- Body: `name`, `username`, `email`, `password`, `confirmPassword`, optional `course`, `college`, `location`, `skills`

#### POST /auth/login
- Log in with email and password
- Body: `email`, `password`

#### GET /auth/me
- Get the currently authenticated user

#### POST /auth/logout
- Log out and clear the cookie

### Users

#### GET /users
- Fetch all users

#### GET /users/:id
- Fetch a single user by ID

#### GET /users/me
- Get logged-in user profile

#### PUT /users/profile
- Update the current user's profile

#### POST /users/:id/connect
- Connect with another user

### Projects

#### GET /projects
- Fetch all projects with optional query filters: `category`, `skill`

#### GET /projects/:id
- Fetch a single project by ID

#### GET /projects/recommended
- Get recommended projects based on user skills

#### POST /projects
- Create a project
- Body: `title`, `description`, `category`, `requiredSkills`, `maxTeamSize`, optional `tags`, `projectLink`

#### PUT /projects/:id
- Update a project

#### POST /projects/:id/join
- Join a project

### Messages

#### GET /messages/:userId
- Fetch chat messages between current user and another user

#### POST /messages/send
- Send a message
- Body: `receiverId`, `content`

### Notifications

#### GET /notifications
- Fetch notifications for the current user

#### PUT /notifications/:id/read
- Mark a notification as read

### Skills

#### GET /skills
- Get all skills

#### GET /skills/:name
- Get a skill by name

#### POST /skills
- Add a new skill

## Response Format

Successful responses generally follow:

```json
{
  "success": true,
  "message": "...",
  "data": {}
}
```

Error responses:

```json
{
  "success": false,
  "message": "Error message"
}
```

## Notes

- MongoDB must be running locally or via a cloud connection
- Configure `.env` using `.env.example`
- Start the backend with `npm install` and `npm run dev`
