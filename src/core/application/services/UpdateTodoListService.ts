import {TodoListRepository} from "../../ports/repositories/TodoListRepository";

export class UpdateTodoListService {
  constructor(
    private readonly repository: TodoListRepository,
  ) {}

  async execute(input: UpdateTodoListInputData): Promise<void> {
    const {listName, todoId, todoText} = input;
    if (todoText) {
      return this.repository.addTodo(listName, todoText);
    }
    if (todoId) {
      return this.repository.removeTodo(listName, todoId);
    }
  }
}

export type UpdateTodoListInputData = {
  listName: string;
  todoId?: string;
  todoText?: string;
};
