### Prerequisites & Initial Setup

#### 1. Project Initialization

```bash
mkdir express-prisma-boilerplate
cd express-prisma-boilerplate
pnpm init

```

#### 2. Install Dependencies

```bash
# Core Dependencies
pnpm add express cors dotenv @prisma/client

# Development Dependencies
pnpm add -D typescript @types/express @types/cors @types/node tsx prisma

```

#### 3. TypeScript & Environment Setup

Generate the default TypeScript configuration file:

```bash
pnpm dlx tsc --init

```

Create a `.env` file in the root directory:

```env
PORT=5000
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"

```

---

### Core Application Setup

#### 4. Express Configuration

##### `src/app/app.ts`

```typescript
import express, { type Request, type Response } from "express";
import cors from "cors";

export const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root Route
app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});
```

##### `src/app/server.ts`

```typescript
import "dotenv/config";
import { app } from "./app";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
```

##### `package.json`

Update your scripts block:

```json
"scripts": {
  "dev": "tsx watch src/app/server.ts",
  "build": "tsc",
  "migrate": "prisma migrate dev",
  "generate": "prisma generate"
}

```

---

### Database Integration (Prisma ORM)

#### 5. Prisma Initialization

Run the initialization command to create the setup:

```bash
npx prisma init

```

#### 6. Database Client Instance

##### `src/app/lib/prisma.ts`

Instantiate the Prisma Client inside `src/app/lib/`:

```typescript
import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
```

#### 7. Test Database Connection

##### `src/script.ts`

```typescript
import { prisma } from "./app/lib/prisma";

async function main() {
  await prisma.$connect();
  console.log("✅ Database connected successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Connection failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

Add a temporary script to `package.json`:

```json
"scripts": {
  "test:db": "tsx src/script.ts"
}

```

Run the connection test:

```bash
pnpm test:db

```

> **Cleanup:** Once verified, remove `src/script.ts` and delete `"test:db"` from `package.json`.

---

### Custom Schema Organization

#### 8. Multi-File Schema Configuration

To organize Prisma schemas modularly:

1. Create a `schema` directory inside `prisma/`:

```bash
mkdir prisma/schema

```

2. Move `prisma/schema.prisma` into `prisma/schema/`:

- Keep global configs (`datasource` and `generator`) inside `prisma/schema/schema.prisma`.
- Clear placeholder models (`User`, `Post`).

3. Update `prisma.config.ts` (or your Prisma config setup) to point to the directory:

```typescript
schema: "prisma/schema";
```

---

### Architecture & Modular Structure

#### 9. Directory Blueprint

This project uses a **Modular Architecture** where each domain context (User, Product, Order) contains its own routes, controllers, services, and types.

```text
.
├── prisma/
│   └── schema/
│       ├── schema.prisma
│       ├── user.prisma
│       └── product.prisma
├── src/
│   ├── app/
│   │   ├── lib/
│   │   │   └── prisma.ts
│   │   ├── modules/
│   │   │   ├── user/
│   │   │   │   ├── user.interface.ts
│   │   │   │   ├── user.service.ts
│   │   │   │   ├── user.controller.ts
│   │   │   │   └── user.route.ts
│   │   │   └── product/
│   │   │       ├── product.interface.ts
│   │   │       ├── product.service.ts
│   │   │       ├── product.controller.ts
│   │   │       └── product.route.ts
│   │   ├── app.ts
│   │   └── server.ts
│   └── types/
├── .env
├── package.json
├── tsconfig.json
└── README.md

```

#### Module File Responsibility Breakdown

| File              | Responsibility                                                 |
| ----------------- | -------------------------------------------------------------- |
| `*.interface.ts`  | TypeScript types, interfaces, and request data transfer shapes |
| `*.service.ts`    | Business logic and Prisma DB queries                           |
| `*.controller.ts` | Handles HTTP requests, calls services, and sends responses     |
| `*.route.ts`      | Express router definitions and middleware mapping              |

---
