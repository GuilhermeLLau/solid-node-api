import { Api } from "../api";
import { Express, Request, Response, Router } from "express";
import express from "express";
export class ApiExpress implements Api {
  private constructor(readonly app: Express) {}

  public static build() {
    const app = express();
    app.use(express.json());
    return new ApiExpress(app);
  }

  public addGetRoute(
    path: string,
    handler: (req: Request, res: Response) => void,
  ): void {
    this.app.get(path, handler);
  }

  public addPostRoute(
    path: string,
    handler: (req: Request, res: Response) => void,
  ): void {
    this.app.post(path, handler);
  }

  public addPutRoute(
    path: string,
    handler: (req: Request, res: Response) => void,
  ): void {
    this.app.put(path, handler);
  }

  public addDeleteRoute(
    path: string,
    handler: (req: Request, res: Response) => void,
  ): void {
    this.app.delete(path, handler);
  }

  public start(port: number) {
    this.app.listen(port, () => {
      console.log("Server runing on port " + port);
      this.printRoutes();
    });
  }

  private printRoutes() {
    if (!this.app._router) {
      console.log("No routes registered");
      return;
    }

    const routes = this.app._router.stack
      .filter((route: any) => route.route)
      .map((route: any) => {
        return {
          path: route.route.path,
          method: route.route.stack[0].method,
        };
      });

    console.log(routes);
  }

  public use(path: string, router: Router): void {
    this.app.use(path, router);
  }
}
