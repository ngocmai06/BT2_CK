import express from "express";
import {createFavorite, getFavorites, updateFavorite, deleteFavorite } from "../controllers/favorite.js";

const router = express.Router();

router.post("/", createFavorite);
router.get("/", getFavorites);
router.put("/:id", updateFavorite);
router.delete("/:id", deleteFavorite);

export default router;