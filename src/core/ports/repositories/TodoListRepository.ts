import {TodoList} from "../../domain/TodoList";

export interface TodoListRepository {
  findByName(listName: string): Promise<TodoList | null>;
  create(listName: string): Promise<TodoList>;
  addTodo(listName: string, todoText: string): Promise<void>;
  removeTodo(listName: string, todoId: string): Promise<void>;
}
