import {UpdateTodoListService} from "../services/UpdateTodoListService";

export class AddOrRemoveTodoOnDefaultList implements AddOrRemoveTodoOnDefaultListInputPort {
  static DEFAULT_LIST_NAME: string = "default";

  constructor(
    private readonly updateTodoListService: UpdateTodoListService,
  ) {}

  async execute(input: AddOrRemoveTodoOnDefaultListInputData, presenter: AddOrRemoveTodoOnDefaultListOutputPort): Promise<void> {
    await this.updateTodoListService.execute({
      ...input,
      listName: AddOrRemoveTodoOnDefaultList.DEFAULT_LIST_NAME,
    });
    presenter.present({success: true});
  }
}

export type AddOrRemoveTodoOnDefaultListInputData = {
  todoId?: string;
  todoText?: string;
};

export type AddOrRemoveTodoOnDefaultListOutputData = {
  success: true;
};

export interface AddOrRemoveTodoOnDefaultListInputPort {
  execute(input: AddOrRemoveTodoOnDefaultListInputData, presenter: AddOrRemoveTodoOnDefaultListOutputPort): Promise<void>;
}

export interface AddOrRemoveTodoOnDefaultListOutputPort {
  present(output: AddOrRemoveTodoOnDefaultListOutputData): void;
}
