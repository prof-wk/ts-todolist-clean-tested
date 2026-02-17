import {beforeEach, describe, expect, test, vi} from "vitest";
import {UpdateTodoListController} from "../../../../src/infrastructure/express/controllers/UpdateTodoListController";
import {
  AddOrRemoveTodoInputData,
  AddOrRemoveTodoInputPort, AddOrRemoveTodoOutputPort,
} from "../../../../src/core/application/usecases/AddOrRemoveTodo";

class FakeAddOrRemoveTodo implements AddOrRemoveTodoInputPort {
  input: AddOrRemoveTodoInputData | undefined;
  presenter: AddOrRemoveTodoOutputPort | undefined;

  execute(input: AddOrRemoveTodoInputData, presenter: AddOrRemoveTodoOutputPort): Promise<void> {
    this.input = input;
    this.presenter = presenter;
    return Promise.resolve();
  }
}

describe("UpdateTodoListController", () => {
  let useCase: FakeAddOrRemoveTodo;
  let controller: UpdateTodoListController;

  beforeEach(() => {
    useCase = new FakeAddOrRemoveTodo();
    controller = new UpdateTodoListController(useCase);
  });

  test("should execute the use-case with request data and a presenter", async () => {
    const listName = "listName";
    const todoId = "todoId";
    const todoText = "todoText";

    const res: any = vi.fn();
    const req: any = {
      params: {listName},
      body: {todoId, nextToDoListItem: todoText},
    };

    await controller.handle(req, res);

    expect(useCase.input).toMatchObject({listName, todoId, todoText});
    expect(useCase.presenter).not.toBeUndefined();
  });
});
