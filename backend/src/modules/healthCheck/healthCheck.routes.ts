import { Router } from "express";
import healthCheck from "./healthCheck.controllers.js";

const healthCheckRouter = Router();

healthCheckRouter.route("/").get(healthCheck);

export default healthCheckRouter;
