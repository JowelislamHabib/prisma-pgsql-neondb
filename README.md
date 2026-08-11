# Xoryth API Documentation

REST API for the Xoryth storefront.

- **Base URL (production):** `https://prisma-pgsql-neondb-ochre.vercel.app/api/v1`
- **Base URL (local):** `http://localhost:8000/api/v1`
- **Runtime:** Express 5 + Prisma 7 (Postgres via Neon)
- **Consumers:** the storefront at `https://xoryth.vercel.app/` reaches this API **only** through its server-side proxy at `/api/proxy/...` (see `xoryth/src/app/api/proxy/[...path]/route.ts`). The backend has no CORS — direct browser calls are not possible; use the frontend proxy or a server-side client.

---

## Conventions

### Response envelope

Every response is JSON of the form:

```json
{ "status": 200, "message": "…", "data": { } }
```

- **`status`** is an application-level code inside the body (200/201 on success, 500 on failure).
- **Gotcha:** controllers always send `HTTP 200` on success (even when `status` is `201`), and `HTTP 500` on error. **Branch on `status >= 400` in the body, never on the HTTP code.**
- Errors surface in `message` (e.g. `"Insufficient stock for X"`). There is no error/validation middleware — payloads are passed to Prisma as-is, so constraint violations (e.g. duplicate email) also come back as `status: 500` with the Prisma message.

### Authentication

- Login sets an **httpOnly cookie** `accessToken=<jwt>` (1-day expiry). All authenticated endpoints read the token from the `Cookie` header: `Cookie: accessToken=<jwt>`.
- Logout (`POST /users/logout`) clears that cookie — public, no body.
- Roles: `ADMIN` and `CUSTOMER`. Signup always creates a `CUSTOMER`; there is no endpoint to change roles (set `role = "ADMIN"` directly in the DB).
- The auth middleware rejects missing/invalid tokens and users with `status = "SUSPENDED"`.
- Unauthorized access returns body `{"status": 500, "message": "You do not have permission to access this resource"}`.

### Soft deletes

All `DELETE` handlers set `isDeleted: true` (never a hard delete). Reads always filter out deleted rows. "Deleting" an order/product/category/review just hides it.

---

## Endpoints

### Users — `/users`

| Method | Path      | Auth           | Body                                                                 | Returns |
|--------|-----------|----------------|----------------------------------------------------------------------|---------|
| POST   | `/signup` | Public         | `{ name, email, password }`                                          | Created user (`status: 201`) |
| POST   | `/login`  | Public         | `{ email, password }`                                                | `{ accessToken, user }` + sets `accessToken` cookie |
| POST   | `/logout` | Public         | —                                                                    | Clears the `accessToken` cookie |
| GET    | `/`       | ADMIN          | —                                                                    | All users |
| GET    | `/:id`    | ADMIN          | —                                                                    | One user |
| PATCH  | `/:id`    | CUSTOMER/ADMIN | `{ name?, image?, address?, phone? }`                                | Updated user |
| DELETE | `/:id`    | ADMIN          | —                                                                    | Soft-deleted user |

Notes:
- Signup hashes the password; the `user` returned by login includes `image`, `address`, `phone`, `role`, `status`.
- `GET /users/:id` is **ADMIN-only** — a customer cannot fetch their own profile; they read the profile fields from the login response / session cookie.

### Categories — `/categories`

| Method | Path    | Auth  | Body                 | Returns |
|--------|---------|-------|----------------------|---------|
| POST   | `/`     | ADMIN | `{ name, image? }`   | Created category (`status: 201`) |
| GET    | `/`     | Public | —                    | All categories |
| GET    | `/:id`  | Public | —                    | One category |
| PATCH  | `/:id`  | ADMIN | `{ name?, image? }`  | Updated category |
| DELETE | `/:id`  | ADMIN | —                    | Soft-deleted category |

### Products — `/products`

| Method | Path    | Auth  | Body                                                      | Returns |
|--------|---------|-------|-----------------------------------------------------------|---------|
| POST   | `/`     | ADMIN | `{ name, description?, price, stock?, image?, categoryId }` | Created product (`status: 201`) |
| GET    | `/`     | Public | —                                                         | All products (with `category`) |
| GET    | `/:id`  | Public | —                                                         | One product |
| PATCH  | `/:id`  | ADMIN | `{ name?, description?, price?, stock?, image?, categoryId? }` | Updated product |
| DELETE | `/:id`  | ADMIN | —                                                         | Soft-deleted product |

Notes:
- `price` is a float; `stock` defaults to `0`.
- `GET /products` returns each product with `category` and `_count.reviews`. `GET /products/:id` embeds the full `reviews` array (each with its `user`).

### Orders — `/orders`

| Method | Path     | Auth          | Body                              | Returns |
|--------|----------|---------------|-----------------------------------|---------|
| POST   | `/`      | CUSTOMER/ADMIN| `{ items: [{ productId, quantity }] }` | Created order (`status: 201`) |
| GET    | `/`      | ADMIN         | —                                 | All orders (with user + items) |
| GET    | `/my`    | CUSTOMER/ADMIN| —                                 | Current user's orders |
| GET    | `/:id`   | CUSTOMER/ADMIN| —                                 | One order (owner only unless ADMIN) |
| PATCH  | `/:id`   | ADMIN         | `{ status }`                      | Updated order |
| DELETE | `/:id`   | ADMIN         | —                                 | Soft-deleted order |

Order creation behavior (transactional):
- The order owner is taken from the authenticated user (`req.user.id`), never from the body.
- For each item it validates the product exists and `stock >= quantity`, else errors `Product Not Found: <id>` / `Insufficient stock for <name>`.
- `totalPrice` is computed server-side (`sum(price * quantity)`); stock is decremented inside the same transaction.
- Non-ADMIN users fetching `/:id` of another user's order get a permission error.

`status` is one of: `PENDING | PROCESSING | SHIPPED | DELIVERED | CANCELLED`.

### Reviews — `/reviews`

| Method | Path              | Auth          | Body                              | Returns |
|--------|-------------------|---------------|-----------------------------------|---------|
| POST   | `/`               | CUSTOMER/ADMIN| `{ rating, comment?, productId }` | Created review (`status: 201`) |
| GET    | `/`               | Public        | —                                 | All reviews (with user + product) |
| GET    | `/product/:productId` | Public    | —                                 | Reviews for a product (with user) |
| GET    | `/:id`            | Public        | —                                 | One review |
| PATCH  | `/:id`            | CUSTOMER/ADMIN| `{ rating?, comment? }`           | Updated review |
| DELETE | `/:id`            | CUSTOMER/ADMIN| —                                 | Soft-deleted review |

Review behavior:
- `rating` is an integer (1–5); no server-side range check.
- One review per `(productId, userId)`. Re-submitting for the same product throws `"You have already reviewed this product"`, unless the previous review was soft-deleted — in which case it is restored with the new content.
- Update/delete on another user's review: allowed only for `ADMIN`, otherwise a permission error.

---

## Data model

All ids are cuid strings. Timestamps: `createdAt`, `updatedAt` (ISO 8601). Soft-delete flag: `isDeleted`.

**User** — `id, email, password (hashed), name, image?, address?, phone?, status, role, isDeleted, createdAt, updatedAt`

**Category** — `id, name (unique), image?, isDeleted, createdAt, updatedAt`

**Product** — `id, name, description?, price, stock, image?, categoryId, category, isDeleted, createdAt, updatedAt`

**Order** — `id, userId, user, status, totalPrice, isDeleted, items[], createdAt, updatedAt`

**OrderItem** — `id, orderId, productId, product, quantity, price, isDeleted`

**Review** — `id, rating, comment?, productId, product, userId, user, isDeleted, createdAt, updatedAt`

### Enums

| Enum        | Values                                     |
|-------------|--------------------------------------------|
| `UserRole`  | `ADMIN`, `CUSTOMER`                        |
| `UserStatus`| `ACTIVE`, `INACTIVE`, `SUSPENDED`          |
| `OrderStatus`| `PENDING`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED` |

---

## Local development

```bash
pnpm dev        # starts API on http://localhost:8000
```

Requires `.env` with `DATABASE_URL` and `JWT_SECRET`. After cloning or editing `prisma/schema/*.prisma`, run `pnpm generate` (the Prisma client at `src/generated/prisma/` is gitignored).

**Example: authenticated request**

```
POST /api/v1/users/login
Content-Type: application/json

{ "email": "user@user.com", "password": "secret" }
```

The response sets the `accessToken` cookie; subsequent calls just attach it:

```
GET /api/v1/orders/my
Cookie: accessToken=eyJhbGciOiJIUzI1NiIs...
```

## Production usage

**Live base URL:** `https://prisma-pgsql-neondb-ochre.vercel.app/api/v1`

The storefront at `https://xoryth.vercel.app/` never calls the backend directly — it goes through the server-side proxy. Client-side code calls `/api/proxy/<path>` on the frontend origin, which forwards to the backend and passes the `accessToken` cookie through:

```
# direct (server-side only — no CORS)
GET https://prisma-pgsql-neondb-ochre.vercel.app/api/v1/products

# via the frontend proxy (works from the browser)
GET https://xoryth.vercel.app/api/proxy/products
Cookie: accessToken=eyJhbGciOiJIUzI1NiIs...
```

Login through the proxy is required for the `Set-Cookie` to reach the browser: `POST https://xoryth.vercel.app/api/proxy/users/login`.
