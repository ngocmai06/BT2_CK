import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/auth.js";
import contactRoutes from "./routes/contact.js";
import userRoutes from "./routes/user.js";
import groupRoutes from "./routes/group.js";
import favoriteRoutes from "./routes/favorite.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/users", userRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/favorites", favoriteRoutes);

app.listen(5000, () => console.log("Server running"));