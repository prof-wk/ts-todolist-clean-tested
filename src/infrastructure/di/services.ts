import {getTodoListRepository} from "./repositories";
import {UpdateTodoListService} from "../../core/application/services/UpdateTodoListService";

export const getUpdateTodoListService = (): UpdateTodoListService => {
  return new UpdateTodoListService(getTodoListRepository());
};
