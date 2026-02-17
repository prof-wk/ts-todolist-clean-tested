import {
  AddOrRemoveTodoOnDefaultListOutputData,
  AddOrRemoveTodoOnDefaultListOutputPort,
} from "../../../core/application/usecases/AddOrRemoveTodoOnDefaultList";
import {Response} from "express";

export class AddOrRemoveTodoOnDefaultListPresenter implements AddOrRemoveTodoOnDefaultListOutputPort {
  constructor(
    private readonly res: Response,
  ) {}

  present(output: AddOrRemoveTodoOnDefaultListOutputData): void {
    this.res.redirect("/");
  }
}
