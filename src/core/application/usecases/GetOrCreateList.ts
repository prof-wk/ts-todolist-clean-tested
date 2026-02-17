import {TodoList} from "../../domain/TodoList";
import {TodoListRepository} from "../../ports/repositories/TodoListRepository";

export class GetOrCreateList implements GetOrCreateListInputPort {
  constructor(
    private readonly repository: TodoListRepository,
  ) {}

  async execute(input: GetOrCreateListInputData, presenter: GetOrCreateListOutputPort): Promise<void> {
    const listName = input.listName.toLowerCase();
    let todoList = await this.repository.findByName(listName);
    if (!todoList) {
      todoList = await this.repository.create(listName);
    }
    presenter.present(todoList);
  }
}

export type GetOrCreateListInputData = {listName: string};

export interface GetOrCreateListInputPort {
  execute(input: GetOrCreateListInputData, presenter: GetOrCreateListOutputPort): Promise<void>;
}

export interface GetOrCreateListOutputPort {
  present(output: TodoList): void;
}
