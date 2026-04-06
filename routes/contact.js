import express from "express";
import {createContact, getContacts, updateContact, deleteContact,
  getContactsByUser,
  getContactsByGroupName,
  searchContactByName,
  getFavoriteContacts,
  sortContacts,
  getContactsByCompany,
  filterContacts,
  getContactsWithGroup,
  countByCity,
  topGroups,
  duplicatePhones,
  noInteraction,
  avgInteraction,
  contactsByMonth
} from "../controllers/contact.js";
import { verifyToken } from "../middleware/verifyToken.js";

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
router.post("/", verifyToken, createContact);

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
router.get("/", verifyToken, getContacts);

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
router.put("/:id", verifyToken,updateContact);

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
router.delete("/:id", verifyToken,deleteContact);

/**
 * @swagger
 * tags:
 *   name: Contacts Queries
 *   description: Quản lý contact và thống kê
 */

//Lấy tất cả liên hệ của user A. 
/**
 * @swagger
 * /api/contacts/user/{userId}:
 *   get:
 *     summary: Lấy tất cả liên hệ của user
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/user/:userId", verifyToken, getContactsByUser);

//Lấy các liên hệ thuộc nhóm “Bạn bè”.
/**
 * @swagger
 * /api/contacts/group:
 *   get:
 *     summary: Lấy liên hệ theo tên group
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *           example: Bạn bè
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/group", verifyToken, getContactsByGroupName); 

//Tìm liên hệ theo tên “Nguyễn Văn A”. 
/**
 * @swagger
 * /api/contacts/search:
 *   get:
 *     summary: Tìm liên hệ theo tên
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *           example: Nguyễn Văn A
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/search", verifyToken, searchContactByName);

//Lấy các liên hệ yêu thích. 
/**
 * @swagger
 * /api/contacts/favorites/{userId}:
 *   get:
 *     summary: Lấy danh sách liên hệ yêu thích
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/favorites/:userId", verifyToken, getFavoriteContacts);

//Sắp xếp danh bạ theo tên tăng dần.
/**
 * @swagger
 * /api/contacts/sort:
 *   get:
 *     summary: Sắp xếp danh bạ theo tên
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/sort", verifyToken, sortContacts);

//Lấy các liên hệ thuộc công ty “FPT”. 
/**
 * @swagger
 * /api/contacts/company:
 *   get:
 *     summary: Lấy liên hệ theo công ty
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: company
 *         schema:
 *           type: string
 *           example: FPT
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/company", verifyToken, getContactsByCompany);

//Lọc các liên hệ ở Hà Nội và thuộc nhóm “Công việc”.
/**
 * @swagger
 * /api/contacts/filter:
 *   get:
 *     summary: Lọc theo địa chỉ và group
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: address
 *         schema:
 *           type: string
 *           example: Hà Nội
 *       - in: query
 *         name: groupName
 *         schema:
 *           type: string
 *           example: Công việc
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/filter", verifyToken, filterContacts);

//Hiển thị liên hệ kèm tên group.  
/**
 * @swagger
 * /api/contacts/with-group:
 *   get:
 *     summary: Hiển thị contact kèm tên group
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/with-group", verifyToken, getContactsWithGroup);

//Thống kê số liên hệ theo thành phố.
/**
 * @swagger
 * /api/contacts/count-by-city:
 *   get:
 *     summary: Thống kê số liên hệ theo thành phố
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/count-by-city", verifyToken, countByCity);

//Tìm top 3 group có nhiều liên hệ nhất. 
/**
 * @swagger
 * /api/contacts/top-groups:
 *   get:
 *     summary: Top 3 group có nhiều liên hệ nhất
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/top-groups", verifyToken, topGroups);

//Tìm các liên hệ có số điện thoại bị trùng. 
/**
 * @swagger
 * /api/contacts/duplicate-phone:
 *   get:
 *     summary: Tìm số điện thoại trùng
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/duplicate-phone", verifyToken, duplicatePhones);

//Tìm các liên hệ chưa từng có tương tác. 
/**
 * @swagger
 * /api/contacts/no-interaction:
 *   get:
 *     summary: Liên hệ chưa từng tương tác
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/no-interaction", verifyToken, noInteraction);

//Tính số lần tương tác trung bình của mỗi liên hệ.
/**
 * @swagger
 * /api/contacts/avg-interaction:
 *   get:
 *     summary: Trung bình số lần tương tác
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/avg-interaction", verifyToken, avgInteraction);

//Thống kê số liên hệ được tạo theo từng tháng.
/**
 * @swagger
 * /api/contacts/by-month:
 *   get:
 *     summary: Thống kê theo tháng
 *     tags: [Contacts Queries]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/by-month", verifyToken, contactsByMonth);


export default router;