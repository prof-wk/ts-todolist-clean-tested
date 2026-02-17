import {beforeEach, describe, expect, test} from "vitest";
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

class FakeGetDefaultListPresenter implements GetDefaultListOutputPort {
  todoList: TodoList | undefined;
  error: DefaultTodoListError | undefined;

  present(output: TodoList): void {
    this.todoList = output;
  }

  presentError(error: DefaultTodoListError): void {
    this.error = error;
  }
}

describe("GetDefaultList use-case", () => {
  const DEFAULT_LIST_NAME = "default";
  let repo: TodoListRepository;
  let useCase: GetDefaultList;
  let presenter: FakeGetDefaultListPresenter;

  beforeEach(() => {
    repo = new FakeTodoListRepository();
    useCase = new GetDefaultList(repo);
    presenter = new FakeGetDefaultListPresenter();
  });

  test("should present DefaultTodoListError.NotFound error when default list doesn't exists", async () => {
    await useCase.execute(presenter)
    expect(presenter.todoList).toBeUndefined();
    expect(presenter.error).toBe(DefaultTodoListError.NotFound);
  });

  test("should present default list when it exists", async () => {
    const todoList = await repo.create(DEFAULT_LIST_NAME);
    await useCase.execute(presenter)
    expect(presenter.todoList).toBe(todoList);
    expect(presenter.error).toBeUndefined();
  });
});
