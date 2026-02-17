import {beforeEach, describe, expect, test, vi} from "vitest";
import {TodoListRepository} from "../../../../src/core/ports/repositories/TodoListRepository";
import {TodoList} from "../../../../src/core/domain/TodoList";
import {GetDefaultList, GetDefaultListOutputPort} from "../../../../src/core/application/usecases/GetDefaultList";
import {DefaultTodoListError} from "../../../../src/core/application/errors/DefaultTodoListError";

class FakeTodoListRepository implements TodoListRepository {
  private todoLists: Record<string, TodoList> = {};

  findByName(listName: string): Promise<TodoList | null> {
    return Promise.resolve(this.todoLists[listName] || null);
  }

  create(listName: string): Promise<TodoList> {
    const todoList = new TodoList(listName, listName);
    this.todoLists[listName] = todoList;
    return Promise.resolve(todoList);
  }

  addTodo(listName: string, todoText: string): Promise<void> {
    throw new Error("Method not implemented.");
  }

  removeTodo(listName: string, todoId: string): Promise<void> {
    throw new Error("Method not implemented.");
  }
}

describe("GetDefaultList use-case with mock presenter", () => {
  const DEFAULT_LIST_NAME = "default";
  let repo: TodoListRepository;
  let useCase: GetDefaultList;
  let presenter: GetDefaultListOutputPort;

  beforeEach(() => {
    repo = new FakeTodoListRepository();
    useCase = new GetDefaultList(repo);
    presenter = {
      present: vi.fn(),
      presentError: vi.fn(),
    };
  });

  test("should present DefaultTodoListError.NotFound error when default list doesn't exists", async () => {
    await useCase.execute(presenter);
    expect(presenter.present).not.toHaveBeenCalled();
    expect(presenter.presentError).toHaveBeenCalledExactlyOnceWith(DefaultTodoListError.NotFound);
  });

  test("should present default list when it exists", async () => {
    const todoList = await repo.create(DEFAULT_LIST_NAME);
    await useCase.execute(presenter);
    expect(presenter.present).toHaveBeenCalledExactlyOnceWith(todoList);
    expect(presenter.presentError).not.toHaveBeenCalled();
  });
});
