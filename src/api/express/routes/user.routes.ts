import { Router } from "express";
import { UserController } from "../controller/user.controller";
import {
  validate,
  validateParams,
} from "../middlewares/zod-validate.middleware";
import { createUserSchema } from "../validators/create-user.schema";
import { updateUserSchema } from "../validators/update-user.schema";
import { updateUserParamsSchema } from "../validators/update-user-params.schame";

export function userRoutes(): Router {
  const router = Router();
  const controller = UserController.build();

  router.get("/", controller.list);
  router.get("/:id", controller.find);
  router.post("/", validate(createUserSchema), controller.create);
  router.put(
    "/:id",
    validateParams(updateUserParamsSchema),
    validate(updateUserSchema),
    controller.update,
  );
  router.delete(
    "/:id",
    validateParams(updateUserParamsSchema),
    controller.delete,
  );

  router.post("/reset-password-request", controller.requestPasswordReset);
  router.post("/reset-password", controller.resetPassword);

  return router;
}
