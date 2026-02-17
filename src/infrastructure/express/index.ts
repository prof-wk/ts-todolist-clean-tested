import express, {Express} from "express";
import bodyParser from "body-parser";
import path from "path";
import {AboutController} from "./controllers/AboutController";
import {GetTodoListController} from "./controllers/GetTodoListController";
import {UpdateTodoListController} from "./controllers/UpdateTodoListController";
import {GetDefaultTodoListController} from "./controllers/GetDefaultTodoListController";
import {UpdateDefaultTodoListController} from "./controllers/UpdateDefaultTodoListController";
import {
  getAddOrRemoveTodo,
  getAddOrRemoveTodoOnDefaultList,
  getGetDefaultList,
  getGetOrCreateList,
} from "../di/usecases";

export const initializeApp = (port: number | string = 12345): Express => {
  const app = express();

  // apply middlewares
  app.use(bodyParser.urlencoded({extended: true}));
  app.set("views", path.join(__dirname, "..", "ejs", "views"));
  app.set("view engine", "ejs");
  app.use(express.static("public"));

  // register routes
  app.get("/about", new AboutController().handle);

  app.route("/")
    .get(new GetDefaultTodoListController(getGetDefaultList()).handle)
    .post(new UpdateDefaultTodoListController(getAddOrRemoveTodoOnDefaultList()).handle);

  app.route("/:listName")
    .get(new GetTodoListController(getGetOrCreateList()).handle)
    .post(new UpdateTodoListController(getAddOrRemoveTodo()).handle);

  // start server
  app.listen(port, () => console.log(`⚡️[server]: Server is running at http://localhost:${port}`));

  return app;
};
