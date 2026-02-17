import {beforeEach, describe, expect, test, vi} from "vitest";
import {UpdateTodoListController} from "../../../../src/infrastructure/express/controllers/UpdateTodoListController";
import {
  AddOrRemoveTodoInputPort,
} from "../../../../src/core/application/usecases/AddOrRemoveTodo";

describe("UpdateTodoListController", () => {
  let useCase: AddOrRemoveTodoInputPort;
  let controller: UpdateTodoListController;

  beforeEach(() => {
    useCase = {execute: vi.fn()};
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

    expect(useCase.execute)
      .toHaveBeenCalledExactlyOnceWith(
        {listName, todoId, todoText},
        expect.objectContaining({present: expect.any(Function)}),
      );
  });
});
