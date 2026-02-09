# Kanban API (Node.js + Express + Prisma + MySQL)

## Data Model (Prisma)
Current schema contains:

- **Board**
  - `id` (UUID string, primary key)
  - `name` (unique)
  - `note` (optional)
  - has many `columns`

- **Column**
  - `id` (UUID string, primary key)
  - `name`
  - `limit` (int)
  - `boardId` → Board
  - has many `tasks`

- **Task**
  - `id` (UUID string, primary key)
  - `title` (optional)
  - `content` (optional)
  - `priority` enum: `LOW | MEDIUM | HIGH` (default LOW)
  - `dateCreated` DateTime (default now)
  - `dueDate` Date only (`@db.Date`)
  - `columnId` → Column
  - `order` (int position within a column; used for sorting)
  - has many `tag`

- **Tag**
  - `id` (UUID string, primary key)
  - `name`
  - `taskId` (optional) → Task (currently modeled as 1 Task → many Tags; Tags can be unassigned)

## Setup

### 1) Install dependencies
```bash
npm install
```

### 2) Configure environment variables
Create `.env`

```env
PORT = 8080
NODE_ENV=development

DATABASE_URL="mysql://root:<password>@localhost:3306/kanban"
DATABASE_USER="root"
DATABASE_PASSWORD="NatureSon22"
DATABASE_NAME="kanban"
DATABASE_HOST="localhost"
DATABASE_PORT=3306
```

### 3) Initialize database schema

#### Option A: Migrations (recommended)
```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 4) Run the server
```bash
npm run dev
```

Server starts on:
- `http://localhost:<PORT>`

## API Endpoints
Mounted in `index.js`:

- `/boards`
- `/columns`
- `/tasks`

endpoints:

### Boards
- `GET /boards`
- `POST /boards`
- `GET /boards/:boardId`
- `PUT /boards/:boardId`
- `DELETE /boards/:boardId`

### Columns
- `GET /columns/:columnId`
- `POST /columns`
- `PUT /columns/:columnId`
- `DELETE /columns/:columnId`

### Tasks
- `GET /tasks`
- `POST /tasks`
- `PUT /tasks/:taskId`
- `DELETE /tasks/:taskId`
