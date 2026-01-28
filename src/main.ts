import "dotenv/config";
import { ApiExpress } from "./api/express/api.express";
import { userRoutes } from "./api/express/routes/user.routes";

function main() {
  const api = ApiExpress.build();

  api.use("/users", userRoutes());

  api.start(8000);
}

main();
