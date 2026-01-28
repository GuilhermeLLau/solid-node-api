import "dotenv/config";
import { ApiExpress } from "./api/express/api.express";
import { userRoutes } from "./api/express/routes/user.routes";
import { errorMiddleware } from "./api/express/middlewares/error/error.middleware";

function main() {
  const api = ApiExpress.build();

  api.use("/users", userRoutes());
  api.app.use(errorMiddleware);
  api.start(8000);
}

main();
