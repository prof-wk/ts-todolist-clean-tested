import {GetOrCreateListOutputPort} from "../../../core/application/usecases/GetOrCreateList";
import {Response} from "express";
import {TodoList} from "../../../core/domain/TodoList";

export class GetOrCreateListPresenter implements GetOrCreateListOutputPort {
  constructor(
    private readonly res: Response,
  ) {}

  present(output: TodoList): void {
    this.res.render("list", {
      listTitle: output.listName.split("-").join(" "),
      todos: output.todos,
    });
  }
}
