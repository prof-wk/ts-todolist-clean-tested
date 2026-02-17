import {TodoList} from "../../domain/TodoList";
import {TodoListRepository} from "../../ports/repositories/TodoListRepository";
import {DefaultTodoListError} from "../errors/DefaultTodoListError";

export class GetDefaultList implements GetDefaultListInputPort {
  static DEFAULT_LIST_NAME: string = "default";

  constructor(
    private readonly repository: TodoListRepository,
  ) {}

  async execute(presenter: GetDefaultListOutputPort): Promise<void> {
    const todoList = await this.repository.findByName(GetDefaultList.DEFAULT_LIST_NAME);
    if (todoList) {
      presenter.present(todoList);
    } else {
      presenter.presentError(DefaultTodoListError.NotFound);
    }
  }
}

export interface GetDefaultListInputPort {
  execute(presenter: GetDefaultListOutputPort): Promise<void>;
}

export interface GetDefaultListOutputPort {
  present(output: TodoList): void;
  presentError(error: DefaultTodoListError): void;
}
