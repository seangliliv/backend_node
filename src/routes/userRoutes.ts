import { Router } from "express";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/userController";
import { authorize } from "../middleware/authorize";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Role:
 *       type: string
 *       enum: [ADMIN, USER]
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: John Doe
 *         email:
 *           type: string
 *           example: john@example.com
 *         role:
 *           $ref: '#/components/schemas/Role'
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     CreateUserInput:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *       properties:
 *         name:
 *           type: string
 *           example: John Doe
 *         email:
 *           type: string
 *           example: john@example.com
 *         password:
 *           type: string
 *           example: secret123
 *         role:
 *           $ref: '#/components/schemas/Role'
 *     UpdateUserInput:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: John Doe
 *         email:
 *           type: string
 *           example: john@example.com
 *         password:
 *           type: string
 *           example: newpassword123
 *         role:
 *           $ref: '#/components/schemas/Role'
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users (ADMIN only)
 *     tags: [Users]
 *     parameters:
 *       - in: header
 *         name: x-user-role
 *         required: true
 *         schema:
 *           type: string
 *           enum: [ADMIN, USER]
 *     responses:
 *       200:
 *         description: List of users
 *       403:
 *         description: Forbidden
 */
router.get("/", authorize("ADMIN"), getUsers);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get user by ID (ADMIN, USER)
 *     tags: [Users]
 *     parameters:
 *       - in: header
 *         name: x-user-role
 *         required: true
 *         schema:
 *           type: string
 *           enum: [ADMIN, USER]
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User found
 *       404:
 *         description: User not found
 *       403:
 *         description: Forbidden
 */
router.get("/:id", authorize("ADMIN", "USER"), getUserById);

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create a new user (ADMIN only)
 *     tags: [Users]
 *     parameters:
 *       - in: header
 *         name: x-user-role
 *         required: true
 *         schema:
 *           type: string
 *           enum: [ADMIN, USER]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserInput'
 *     responses:
 *       201:
 *         description: User created
 *       403:
 *         description: Forbidden
 */
router.post("/", authorize("ADMIN"), createUser);

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update a user (ADMIN only)
 *     tags: [Users]
 *     parameters:
 *       - in: header
 *         name: x-user-role
 *         required: true
 *         schema:
 *           type: string
 *           enum: [ADMIN, USER]
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateUserInput'
 *     responses:
 *       200:
 *         description: User updated
 *       403:
 *         description: Forbidden
 *       404:
 *         description: User not found
 */
router.put("/:id", authorize("ADMIN"), updateUser);

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete a user (ADMIN only)
 *     tags: [Users]
 *     parameters:
 *       - in: header
 *         name: x-user-role
 *         required: true
 *         schema:
 *           type: string
 *           enum: [ADMIN, USER]
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User deleted
 *       403:
 *         description: Forbidden
 *       404:
 *         description: User not found
 */
router.delete("/:id", authorize("ADMIN"), deleteUser);

export default router;