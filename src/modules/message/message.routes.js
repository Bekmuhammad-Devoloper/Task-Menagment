import { Router } from "express";
import { messageController } from "./message.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { guardMiddleware } from "../../middlewares/guard.middleware.js";

const messageRouter = Router();

/**
 * @openapi
 * tags:
 *   - name: Messages
 *     description: Message management
 */

/**
 * @openapi
 * /api/messages:
 *   post:
 *     tags: [Messages]
 *     summary: Create a message
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *               message:
 *                 type: string
 *               from:
 *                 type: string
 *               to:
 *                 type: string
 *               isRead:
 *                 type: boolean
 *             required:
 *               - userId
 *               - message
 *               - from
 *               - to
 *     responses:
 *       201:
 *         description: Created
 */

messageRouter.post(
  "/",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware
    .verifyRole("admin", "leader", "manager", "user")
    .bind(guardMiddleware),
  messageController.create.bind(messageController)
);

messageRouter.get(
  "/",
  authMiddleware.verifyToken.bind(authMiddleware),
  messageController.getAll.bind(messageController)
);

/**
 * @openapi
 * /api/messages:
 *   get:
 *     tags: [Messages]
 *     summary: Get all messages
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */

messageRouter.get(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  messageController.getById.bind(messageController)
);

/**
 * @openapi
 * /api/messages/{id}:
 *   get:
 *     tags: [Messages]
 *     summary: Get message by id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: OK
 */

messageRouter.put(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  messageController.update.bind(messageController)
);

/**
 * @openapi
 * /api/messages/{id}:
 *   put:
 *     tags: [Messages]
 *     summary: Update a message
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *               isRead:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Updated
 */

messageRouter.delete(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware
    .verifyRole("admin", "leader", "manager")
    .bind(guardMiddleware),
  messageController.delete.bind(messageController)
);

/**
 * @openapi
 * /api/messages/{id}:
 *   delete:
 *     tags: [Messages]
 *     summary: Delete a message
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Deleted
 */

export { messageRouter };
