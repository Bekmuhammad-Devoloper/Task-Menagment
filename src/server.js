import express from "express";
import { modulesRouter } from "./modules/modules.routes.js";
import cors from "cors";
import { config } from "./common/config/index.js";
import { configSchema } from "./common/schema/config.schema.js";
import { dbConection } from "./lib/mongodbConnection.js";
import http from "node:http";
import path from "node:path";
import { validator } from "./lib/validator.js";
import { CustomError } from "./lib/customError.js";
import { errorHandler } from "./lib/error.handeler.js";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./common/config/swagger.config.js";

validator(configSchema, config);

const app = express();
const server = http.createServer(app);

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "http://localhost:5500",
      "http://127.0.0.1:5500",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.use(
  "/messages-client",
  express.static(
    path.join(process.cwd(), "src", "modules", "message", "client")
  )
);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/api-docs.json", (req, res) => res.json(swaggerSpec));

(async () => {
  try {
    await dbConection();
    console.log("DB successfully connected");
  } catch (error) {
    throw new CustomError(500, error.message);
  }
})();
app.use("/api", modulesRouter);
app.use((req, res, next) => {
  try {
    const url = req.url;
    const method = req.method;

    const statusCode = 404;
    const message = `This ${method} to ${url} is not implemented!`;

    throw new CustomError(statusCode, message);
  } catch (error) {
    next(error);
  }
});
app.use(errorHandler);
server.listen(config.PORT, () => {
  console.log(`Server is running on port http://localhost:${config.PORT}`);
  console.log(
    `Swagger is running on port http://localhost:${config.PORT}/api-docs`
  );
});
