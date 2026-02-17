import {UpdateTodoListService} from "../services/UpdateTodoListService";

export class AddOrRemoveTodo implements AddOrRemoveTodoInputPort {
  constructor(
    private readonly updateTodoListService: UpdateTodoListService,
  ) {}

  async execute(input: AddOrRemoveTodoInputData, presenter: AddOrRemoveTodoOutputPort): Promise<void> {
    input.listName = input.listName.toLowerCase();
    await this.updateTodoListService.execute(input);
    presenter.present({listName: input.listName});
  }
}

export type AddOrRemoveTodoInputData = {
  listName: string;
  todoId?: string;
  todoText?: string;
};

export type AddOrRemoveTodoOutputData = {
  listName: string;
};

export interface AddOrRemoveTodoInputPort {
  execute(input: AddOrRemoveTodoInputData, presenter: AddOrRemoveTodoOutputPort): Promise<void>;
}

export interface AddOrRemoveTodoOutputPort {
  present(output: AddOrRemoveTodoOutputData): void;
}
