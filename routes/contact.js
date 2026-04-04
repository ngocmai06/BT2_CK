import express from "express";
import {createContact, getContacts, updateContact, deleteContact} from "../controllers/contact.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Contacts
 */

/**
 * @swagger
 * /api/contacts:
 *   post:
 *     summary: Tạo contact
 *     tags: [Contacts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullname
 *               - phone
 *               - email
 *               - address
 *               - company
 *             properties:
 *               fullname:
 *                 type: string
 *                 description: Tên đầy đủ
 *               phone:
 *                 type: string
 *                 description: Số điện thoại
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Email
 *               address:
 *                 type: string
 *                 description: Địa chỉ
 *               company:
 *                 type: string
 *                 description: Công ty
 *     responses:
 *       200:
 *         description: Created
 */
router.post("/", createContact);

/**
 * @swagger
 * /api/contacts:
 *   get:
 *     summary: Lấy danh sách contact 
 *     tags: [Contacts]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/", getContacts);

/**
 * @swagger
 * /api/contacts/{id}:
 *   put:
 *     summary: Cập nhật contact
 *     tags: [Contacts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Updated
 */
router.put("/:id", updateContact);

/**
 * @swagger
 * /api/contacts/{id}:
 *   delete:
 *     summary: Xóa contact
 *     tags: [Contacts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/:id", deleteContact);

export default router;