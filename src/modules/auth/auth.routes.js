import { Router } from "express";
import { authController } from "./auth.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";

const authRouter = Router();

/**
 * @openapi
 * tags:
 *   - name: Auth
 *     description: Authentication routes
 */

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login a user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Logged in
 */
authRouter.post("/login", authController.login.bind(authController));

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *                 description: User's full name (minimum 3 characters)
 *               email:
 *                 type: string
 *                 format: email
 *                 description: User's email address
 *               password:
 *                 type: string
 *                 minLength: 6
 *                 description: Password (minimum 6 characters)
 *               phone:
 *                 type: string
 *                 pattern: '^\+998[0-9]{9}$'
 *                 description: Phone number in format +998XXXXXXXXX
 *               role:
 *                 type: string
 *                 enum: [admin, user, manager, employee, leader]
 *                 default: user
 *             required:
 *               - fullName
 *               - email
 *               - password
 *               - phone
 *           example:
 *             fullName: "Bekmuhammad"
 *             email: "bek@gmail.com"
 *             password: "20062601"
 *             phone: "+998901234567"
 *             role: "user"
 *     responses:
 *       201:
 *         description: User successfully registered
 *       400:
 *         description: Bad request - validation error or email/phone already exists
 */
authRouter.post("/register", authController.register.bind(authController));

/**
 * @openapi
 * /api/auth/refresh:
 *   post:
 *     tags: [Auth]
 *     summary: Refresh access token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: Token refreshed
 */
authRouter.post("/refresh", authController.refresh.bind(authController));

authRouter.post("/logout", authController.logout.bind(authController));
authRouter.get(
  "/me",
  authMiddleware.verifyToken.bind(authMiddleware),
  authController.me.bind(authController)
);
/**
 * @openapi
 * /api/auth/change-password:
 *   post:
 *     tags: [Auth]
 *     summary: Change password for authenticated user
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               oldPassword:
 *                 type: string
 *               newPassword:
 *                 type: string
 *               confirmPassword:
 *                 type: string
 *     responses:
 *       200:
 *         description: Password changed
 */
authRouter.post(
  "/change-password",
  authMiddleware.verifyToken.bind(authMiddleware),
  authController.changePassword.bind(authController)
);

export { authRouter };
