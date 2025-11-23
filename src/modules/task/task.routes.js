import { Router } from "express";
import { taskController } from "./task.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { guardMiddleware } from "../../middlewares/guard.middleware.js";

const taskRouter = Router();

/**
 * @openapi
 * tags:
 *   - name: Tasks
 *     description: Task management
 */

/**
 * @openapi
 * /api/tasks:
 *   post:
 *     tags: [Tasks]
 *     summary: Create a task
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
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [created, started, inprogress, ended]
 *               userId:
 *                 type: string
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *             required:
 *               - title
 *               - description
 *               - userId
 *     responses:
 *       201:
 *         description: Created
 */

taskRouter.post(
  "/",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware
    .verifyRole("admin", "leader", "manager")
    .bind(guardMiddleware),
  taskController.create.bind(taskController)
);

taskRouter.get(
  "/",
  authMiddleware.verifyToken.bind(authMiddleware),
  taskController.getAll.bind(taskController)
);

/**
 * @openapi
 * /api/tasks:
 *   get:
 *     tags: [Tasks]
 *     summary: Get all tasks
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */

taskRouter.get(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  taskController.getById.bind(taskController)
);

/**
 * @openapi
 * /api/tasks/{id}:
 *   get:
 *     tags: [Tasks]
 *     summary: Get task by id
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

taskRouter.get(
  "/user/:userId",
  authMiddleware.verifyToken.bind(authMiddleware),
  taskController.getByUserId.bind(taskController)
);

/**
 * @openapi
 * /api/tasks/user/{userId}:
 *   get:
 *     tags: [Tasks]
 *     summary: Get tasks by user id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: OK
 */

taskRouter.put(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  taskController.update.bind(taskController)
);

/**
 * @openapi
 * /api/tasks/{id}:
 *   put:
 *     tags: [Tasks]
 *     summary: Update a task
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
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [created, started, inprogress, ended]
 *               userId:
 *                 type: string
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Updated
 */

taskRouter.delete(
  "/:id",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware
    .verifyRole("admin", "leader", "manager")
    .bind(guardMiddleware),
  taskController.delete.bind(taskController)
);

/**
 * @openapi
 * /api/tasks/{id}:
 *   delete:
 *     tags: [Tasks]
 *     summary: Delete a task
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

taskRouter.patch(
  "/:id/:status",
  authMiddleware.verifyToken.bind(authMiddleware),
  guardMiddleware
    .verifyRole("admin", "leader", "manager")
    .bind(guardMiddleware),
  taskController.updateStatus.bind(taskController)
);

/**
 * @openapi
 * /api/tasks/{id}/{status}:
 *   patch:
 *     tags: [Tasks]
 *     summary: Update task status
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: status
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Status updated
 */

/**
 * @openapi
 * /api/tasks/status/{status}:
 *   get:
 *     tags: [Tasks]
 *     summary: Get all tasks by status
 *     description: |
 *       Retrieve all tasks with a specific status.
 *       Returns an array of all matching tasks.
 *       All authenticated users can access this endpoint.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: status
 *         required: true
 *         schema:
 *           type: string
 *           enum: [created, started, inprogress, ended]
 *         description: Task status to filter by
 *         examples:
 *           created:
 *             value: "created"
 *             summary: Get all newly created tasks
 *           started:
 *             value: "started"
 *             summary: Get all started tasks
 *           inprogress:
 *             value: "inprogress"
 *             summary: Get all tasks in progress
 *           ended:
 *             value: "ended"
 *             summary: Get all completed tasks
 *     responses:
 *       200:
 *         description: Tasks found successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Found 5 task(s) with status: inprogress"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "507f1f77bcf86cd799439011"
 *                       title:
 *                         type: string
 *                         example: "Complete API documentation"
 *                       description:
 *                         type: string
 *                         example: "Add Swagger docs to all endpoints"
 *                       status:
 *                         type: string
 *                         enum: [created, started, inprogress, ended]
 *                         example: "inprogress"
 *                       userId:
 *                         type: string
 *                         example: "507f1f77bcf86cd799439011"
 *                       startDate:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-11-22T08:00:00Z"
 *                       endDate:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-11-25T18:00:00Z"
 *       404:
 *         description: No tasks found with this status
 *       401:
 *         description: Unauthorized - Invalid or missing token
 */
taskRouter.get(
  "/status/:status",
  authMiddleware.verifyToken.bind(authMiddleware),
  taskController.getByTaskStatus.bind(taskController)
);

export { taskRouter };
