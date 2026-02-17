import {Request, Response} from "express";
import {AddOrRemoveTodoPresenter} from "../presenters/AddOrRemoveTodoPresenter";
import {AddOrRemoveTodoInputPort} from "../../../core/application/usecases/AddOrRemoveTodo";

export class UpdateTodoListController {
  constructor(
    private readonly useCase: AddOrRemoveTodoInputPort,
  ) {}

  handle = async (req: Request, res: Response) => {
    const listName = req.params.listName as string;
    const {todoId = "", nextToDoListItem = ""} = req.body;
    const presenter = new AddOrRemoveTodoPresenter(res);
    await this.useCase.execute({listName, todoId, todoText: nextToDoListItem}, presenter);
  };
}
