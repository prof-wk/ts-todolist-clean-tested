import {AddOrRemoveTodoOutputData, AddOrRemoveTodoOutputPort} from "../../../core/application/usecases/AddOrRemoveTodo";
import {Response} from "express";

export class AddOrRemoveTodoPresenter implements AddOrRemoveTodoOutputPort {
  constructor(
    private readonly res: Response,
  ) {}

  present(output: AddOrRemoveTodoOutputData): void {
    this.res.redirect(`/${output.listName.toLowerCase()}`);
  }
}
