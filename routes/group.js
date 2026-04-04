import express from "express";
import { createGroup, getGroups, updateGroup, deleteGroup } from "../controllers/group.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Groups
 */

/**
 * @swagger
 * /api/groups:
 *   post:
 *     summary: Tạo group
 *     tags: [Groups]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - userId
 *             properties:
 *               name:
 *                 type: string
 *                 description: Tên nhóm
 *               userId:
 *                 type: string
 *                 description: ID của user tạo nhóm
 *     responses:
 *       200:
 *         description: Created
 */
router.post("/", createGroup);

/**
 * @swagger
 * /api/groups:
 *   get:
 *     summary: Lấy danh sách group
 *     tags: [Groups]
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/", getGroups);

/**
 * @swagger
 * /api/groups/{id}:
 *   put:
 *     summary: Cập nhật group
 *     tags: [Groups]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Updated
 */
router.put("/:id", updateGroup);

/**
 * @swagger
 * /api/groups/{id}:
 *   delete:
 *     summary: Xóa group
 *     tags: [Groups]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/:id", deleteGroup);

export default router;