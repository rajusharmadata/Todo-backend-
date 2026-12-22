# Todo Backend

Todo application backend API built with Express and MongoDB (Mongoose), deployed on Vercel.

## 🛠️ Tech Stack

- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Config:** dotenv
- **Deployment:** Vercel

## 📁 Project Structure

```text
config/        # Configuration
controllers/   # Route controllers
models/        # Mongoose models
routes/        # API routes
index.js       # Entry point
```

## 🚀 Getting Started

```bash
npm install
node index.js
```

> Set your MongoDB connection string in `.env` (never commit real secrets).

## 👤 Author

**Raju Sharma** — B.Tech CSE '27, Delhi, India

- LinkedIn: [linkedin.com/in/rajukumarlinkd](https://www.linkedin.com/in/rajukumarlinkd)
- Portfolio: [devraju.netlify.app](https://devraju.netlify.app)
- GitHub: [@rajusharmadata](https://github.com/rajusharmadata)

## Configuration & health

Copy `.env.example` to `.env` and set `DATABASE_URL` (MongoDB connection
string) and optionally `PORT`. Run with `npm start`.
Health check: `GET /health`. Todo API is mounted under `/api/v1`.
