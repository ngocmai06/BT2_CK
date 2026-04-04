import express from "express";
import {createFavorite, getFavorites, updateFavorite, deleteFavorite } from "../controllers/favorite.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Favorites
 */

/**
 * @swagger
 * /api/favorites:
 *   post:
 *     summary: Tạo favorite
 *     tags: [Favorites]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - contactId
 *             properties:
 *               userId:
 *                 type: string
 *                 description: ID của user
 *               contactId:
 *                 type: string
 *                 description: ID của contact
 *     responses:
 *       200:
 *         description: Created
 */
router.post("/", createFavorite);

/**
 * @swagger
 * /api/favorites:
 *   get:
 *     summary: Lấy danh sách favorite
 *     tags: [Favorites]
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/", getFavorites);

/**
 * @swagger
 * /api/favorites/{id}:
 *   put:
 *     summary: Cập nhật favorite
 *     tags: [Favorites]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Updated
 */
router.put("/:id", updateFavorite);

/**
 * @swagger
 * /api/favorites/{id}:
 *   delete:
 *     summary: Xóa favorite
 *     tags: [Favorites]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/:id", deleteFavorite);

export default router;