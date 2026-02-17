import {Request, Response} from "express";
import {GetOrCreateListPresenter} from "../presenters/GetOrCreateListPresenter";
import {GetOrCreateListInputPort} from "../../../core/application/usecases/GetOrCreateList";

export class GetTodoListController {
  constructor(
    private readonly useCase: GetOrCreateListInputPort,
  ) {}

  handle = async (req: Request, res: Response) => {
    const listName = req.params.listName as string;
    const presenter = new GetOrCreateListPresenter(res);
    await this.useCase.execute({listName}, presenter);
  };
}
