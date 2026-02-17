import {GetDefaultListOutputPort} from "../../../core/application/usecases/GetDefaultList";
import {Response} from "express";
import {TodoList} from "../../../core/domain/TodoList";
import {DefaultTodoListError} from "../../../core/application/errors/DefaultTodoListError";
import {getDate} from "../../util/date";

export class GetDefaultListPresenter implements GetDefaultListOutputPort {
  constructor(
    private readonly res: Response,
  ) {}

  present(output: TodoList): void {
    this.res.render("list", {
      listTitle: getDate(),
      todos: output.todos,
    });
  }

  presentError(error: DefaultTodoListError) {
    if (error === DefaultTodoListError.NotFound) {
      this.res.status(404).render("404");
    }
  }
}
