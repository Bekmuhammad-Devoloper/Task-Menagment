import { Router } from "express";
import { notificationController } from "./notification.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { guardMiddleware } from "../../middlewares/guard.middleware.js";

const notificationRouter = Router();

/**
 * @openapi
 * tags:
 *   - name: Notifications
 *     description: Notification management
 */

/**
 * @openapi
 * /api/notifications:
 *   post:
 *     tags: [Notifications]
 *     summary: Create a notification
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               message:
 *                 type: string
 *               isGlobal:
 *                 type: boolean
 *               userId:
 *                 type: string
 *             required:
 *               - title
 *               - message
 *               - isGlobal
 *     responses:
 *       201:
 *         description: Created
 */

notificationRouter.post(
  "/",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware
    .verifyRole("admin", "leader", "manager")
    .bind(guardMiddleware),
  notificationController.create.bind(notificationController)
);

notificationRouter.get(
  "/",
  authMiddleware.verifyToken.bind(authMiddleware),
  notificationController.getAll.bind(notificationController)
);

/**
 * @openapi
 * /api/notifications:
 *   get:
 *     tags: [Notifications]
 *     summary: Get all notifications
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */

notificationRouter.get(
  "/isGlobal/:isGlobal",
  authMiddleware.verifyToken.bind(authMiddleware),
  notificationController.getByisGlobal.bind(notificationController)
);

/**
 * @openapi
 * /api/notifications/isGlobal/{isGlobal}:
 *   get:
 *     tags: [Notifications]
 *     summary: Get notifications by isGlobal flag
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: isGlobal
 *         required: true
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: OK
 */

notificationRouter.get(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  notificationController.getById.bind(notificationController)
);

/**
 * @openapi
 * /api/notifications/{id}:
 *   get:
 *     tags: [Notifications]
 *     summary: Get notification by id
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

notificationRouter.delete(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware
    .verifyRole("admin", "leader", "manager")
    .bind(guardMiddleware),
  notificationController.delete.bind(notificationController)
);

/**
 * @openapi
 * /api/notifications/{id}:
 *   delete:
 *     tags: [Notifications]
 *     summary: Delete notification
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

export { notificationRouter };
