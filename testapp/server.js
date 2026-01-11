const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const { MongoClient } = require("mongodb");
const cors = require("cors");

dotenv.config();

const app = express();

/* ---------- Middleware ---------- */
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

/* ---------- MongoDB Setup ---------- */
const client = new MongoClient(process.env.MONGO_URI);
let db;

async function connectDB() {
  try {
    await client.connect();
    db = client.db(process.env.DB_NAME || "dockerTest");
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

connectDB();

/* ---------- Routes ---------- */

// POST: create user
app.post("/api/user", async (req, res) => {
  try {
    const { name, email } = req.body;

    // validation
    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required" });
    }

    const result = await db.collection("users").insertOne({
      name,
      email,
      createdAt: new Date(),
    });

    res.status(201).json({
      success: true,
      id: result.insertedId,
    });
  } catch (err) {
    console.log(error)
    console.error("POST /api/user error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// GET: fetch users
app.get("/api/user", async (req, res) => {
  try {
    const users = await db.collection("users").find().toArray();

    res.json({
      count: users.length,
      data: users,
    });
  } catch (err) {
    console.error("GET /api/user error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});
//http://localhost:3000/api/user
/* ---------- Server ---------- */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
