import {getTodoListRepository} from "./repositories";
import {getUpdateTodoListService} from "./services";
import {AddOrRemoveTodo, AddOrRemoveTodoInputPort} from "../../core/application/usecases/AddOrRemoveTodo";
import {
  AddOrRemoveTodoOnDefaultList,
  AddOrRemoveTodoOnDefaultListInputPort,
} from "../../core/application/usecases/AddOrRemoveTodoOnDefaultList";
import {GetDefaultList, GetDefaultListInputPort} from "../../core/application/usecases/GetDefaultList";
import {GetOrCreateList, GetOrCreateListInputPort} from "../../core/application/usecases/GetOrCreateList";

export const getAddOrRemoveTodo = (): AddOrRemoveTodoInputPort => {
  return new AddOrRemoveTodo(getUpdateTodoListService());
};

export const getAddOrRemoveTodoOnDefaultList = (): AddOrRemoveTodoOnDefaultListInputPort => {
  return new AddOrRemoveTodoOnDefaultList(getUpdateTodoListService());
};

export const getGetDefaultList = (): GetDefaultListInputPort => {
  return new GetDefaultList(getTodoListRepository());
};

export const getGetOrCreateList = (): GetOrCreateListInputPort => {
  return new GetOrCreateList(getTodoListRepository());
};
