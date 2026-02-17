import {Request, Response} from "express";
import {AddOrRemoveTodoOnDefaultListPresenter} from "../presenters/AddOrRemoveTodoOnDefaultListPresenter";
import {AddOrRemoveTodoOnDefaultListInputPort} from "../../../core/application/usecases/AddOrRemoveTodoOnDefaultList";

export class UpdateDefaultTodoListController {
  constructor(
    private readonly useCase: AddOrRemoveTodoOnDefaultListInputPort,
  ) {}

  handle = async (req: Request, res: Response) => {
    const {todoId = "", nextToDoListItem = ""} = req.body;
    const presenter = new AddOrRemoveTodoOnDefaultListPresenter(res);
    await this.useCase.execute({todoId, todoText: nextToDoListItem}, presenter);
  };
}
