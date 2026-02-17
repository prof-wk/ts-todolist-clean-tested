import {beforeEach, describe, expect, test} from "vitest";
import {TodoListRepository} from "../../../../src/core/ports/repositories/TodoListRepository";
import {TodoList} from "../../../../src/core/domain/TodoList";
import {UpdateTodoListService} from "../../../../src/core/application/services/UpdateTodoListService";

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
    this.todoLists[listName].todos.push({id: todoText, text: todoText});
    return Promise.resolve();
  }

  removeTodo(listName: string, todoId: string): Promise<void> {
    const todoList = this.todoLists[listName];
    this.todoLists[listName] = new TodoList(listName, listName, todoList.todos.filter(el => el.id !== todoId));
    return Promise.resolve();
  }
}

describe("UpdateTodoListService service", () => {
  let repo: FakeTodoListRepository;
  let service: UpdateTodoListService;

  beforeEach(() => {
    repo = new FakeTodoListRepository();
    service = new UpdateTodoListService(repo);
  });

  test("should add todo when text is provided", async () => {
    const listName = "Test list";
    const todoText = "Test todo";

    await repo.create(listName);
    await service.execute({listName, todoText});
    const todoList = await repo.findByName(listName);

    expect(todoList?.getSize()).toBe(1);
    expect(todoList?.todos[0].text).toBe(todoText);
  });

  test("should remove todo when id is provided", async () => {
    const listName = "listName";
    const todoText = "todoText";

    await repo.create(listName);
    await repo.addTodo(listName, todoText);
    await service.execute({listName, todoId: todoText});
    const todoList = await repo.findByName(listName);

    expect(todoList?.getSize()).toBe(0);
  });
});
