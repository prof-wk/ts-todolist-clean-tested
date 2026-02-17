import {Request, Response} from "express";
import {GetDefaultListPresenter} from "../presenters/GetDefaultListPresenter";
import {GetDefaultListInputPort} from "../../../core/application/usecases/GetDefaultList";

export class GetDefaultTodoListController {
  constructor(
    private readonly useCase: GetDefaultListInputPort,
  ) {}

  handle = async (req: Request, res: Response) => {
    const presenter = new GetDefaultListPresenter(res);
    await this.useCase.execute(presenter);
  };
}
