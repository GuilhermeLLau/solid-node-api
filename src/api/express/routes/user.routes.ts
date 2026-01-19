import { Router } from "express";
import { UserController } from "../controller/user.controller";

export function userRoutes(): Router {
  const router = Router();
  const controller = UserController.build();

  router.get("/", controller.list);
  router.post("/", controller.create);

  return router;
}
