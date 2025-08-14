# MaterialsPro – Backend Technical Test (MongoDB)

Node.js + Express API using **MongoDB (Mongoose)** with JWT auth, and Docker. Models: **User**, **Project**, **Bid**, **Milestone** with role-based access.

## Stack
- Node.js, Express
- MongoDB, Mongoose
- JWT, express-validator
- Helmet, CORS, Morgan
- Docker + docker-compose
- AWS Elastic Beanstalk (Docker) notes

---

## Run Locally

1. Start MongoDB locally or use MongoDB Atlas.
2. Install & run:
   ```bash
   npm install
   npm start
   ```



## Model Overview
- **User**: `{ name, email, password, role }`
- **Project**: `{ title, description, location, homeowner: UserId }`
- **Bid**: `{ project: ProjectId, contractor: UserId, price, estimatedDurationDays }`
- **Milestone**: `{ project: ProjectId, title, description, status }`

Relationships implemented with MongoDB `ObjectId` refs.

---

## Endpoints

### Auth
- `POST /api/auth/register` → `{ name, email, password, role: "Homeowner"|"Contractor"|"ProjectManager" }`
- `POST /api/auth/login` → `{ email, password }` → `{ user, token }`

### Projects
- `POST /api/projects` (Homeowner only) → create project
- `GET /api/projects/:id` → project details with `bids` and `milestones`

### Bids
- `POST /api/bids` (Contractor only) → submit bid

### Milestones
- `GET /api/milestones/:projectId` → list milestones for project

> Access control rules:
> - Homeowner can view **only** their own projects/milestones
> - Contractor cannot bid on their own projects
> - ProjectManager can view any project

---

## Sample cURL

### Register (Homeowner)
```bash
curl -X POST http://localhost:5000/api/auth/register  -H "Content-Type: application/json"  -d '{"name":"Ada Home","email":"ada@example.com","password":"secret123","role":"Homeowner"}'
```

### Register (Contractor)
```bash
curl -X POST http://localhost:5000/api/auth/register  -H "Content-Type: application/json"  -d '{"name":"Bode Build","email":"bode@example.com","password":"secret123","role":"Contractor"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login  -H "Content-Type: application/json"  -d '{"email":"ada@example.com","password":"secret123"}'
```

### Create Project
```bash
curl -X POST http://localhost:5000/api/projects  -H "Authorization: Bearer <TOKEN>" -H "Content-Type: application/json"  -d '{"title":"Bungalow","description":"3-bed build","location":"Abuja"}'
```

### Get Project
```bash
curl -X GET http://localhost:5000/api/projects/<PROJECT_ID>  -H "Authorization: Bearer <TOKEN>"
```

### Create Bid (Contractor)
```bash
curl -X POST http://localhost:5000/api/bids  -H "Authorization: Bearer <TOKEN>" -H "Content-Type: application/json"  -d '{"projectId":"<PROJECT_ID>","price":2500000,"estimatedDurationDays":30}'
```

### Get Milestones
```bash
curl -X GET http://localhost:5000/api/milestones/<PROJECT_ID>  -H "Authorization: Bearer <TOKEN>"
```


