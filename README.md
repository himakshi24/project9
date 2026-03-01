# WanderLust

A travel listings web app inspired by Airbnb. Built with **Express**, **MongoDB**, **EJS**, and **Passport** for authentication.

---

## Features

- **Listings**: Create, read, update, delete travel listings (title, description, price, location, image via Cloudinary).
- **Reviews**: Add and delete reviews on listings (rating + comment); one-to-many with listings.
- **Users**: Sign up and log in with session-based auth (Passport local strategy).
- **Authorization**: Only the listing owner can edit/delete a listing; only the review author can delete their review.

---

## Setup

### Prerequisites

- **Node.js** (v18+ recommended)
- **MongoDB** running locally, or a remote MongoDB URI

### Install

```bash
npm install
```

### Environment

1. Copy the example env file:
   ```bash
   cp .env.example .env
   ```
2. Edit `.env` and set:
   - **SESSION_SECRET** – Required in production; use a long random string.
   - **CLOUD_NAME**, **CLOUD_NAME_API_KEY**, **CLOUD_NAME_API_SECRET** – From [Cloudinary](https://cloudinary.com) for image uploads.
   - **MONGODB_URI** (optional) – Default is `mongodb://127.0.0.1:27017/wanderlust`.

### Run

```bash
node app.js
```

Server runs at **http://localhost:8080**.

---

## Optional: Seed database

To preload sample listings:

1. Start the app and **create a user** (Sign up).
2. Get that user’s MongoDB `_id` (e.g. from MongoDB Compass or a temporary route).
3. Set in `.env`: `SEED_OWNER_ID=<that _id>`.
4. Run the init script (e.g. `node init/index.js`).  
   **Warning:** This deletes all existing listings and inserts seed data.

---

## Project structure

| Path           | Purpose                          |
|----------------|----------------------------------|
| `app.js`       | Express app, MongoDB, session, Passport, routes |
| `routes/`      | Listing, reviews, user routes    |
| `controllers/` | Request handlers                 |
| `models/`      | Mongoose: Listing, Review, User  |
| `views/`       | EJS templates (use this, not root `listings/`) |
| `middleware.js`| Auth and validation              |
| `CloudConfig.js` | Cloudinary config              |

---

## Submission (assignment)

For **agent code**, **performance**, **comparison**, **problem focus**, **documentation**, and **security**, see **[SUBMISSION.md](./SUBMISSION.md)**.
