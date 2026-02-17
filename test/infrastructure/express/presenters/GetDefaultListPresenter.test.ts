import {beforeEach, describe, expect, test, vi} from "vitest";
import {DefaultTodoListError} from "../../../../src/core/application/errors/DefaultTodoListError";
import {GetDefaultListPresenter} from "../../../../src/infrastructure/express/presenters/GetDefaultListPresenter";
import {TodoList} from "../../../../src/core/domain/TodoList";

const MockResponse = vi.fn(class {
  render = vi.fn();
  status = vi.fn().mockReturnThis();
});

describe("GetDefaultListPresenter", () => {
  let res: any;
  let presenter: GetDefaultListPresenter;

  beforeEach(() => {
    res = new MockResponse();
    presenter = new GetDefaultListPresenter(res);
  });

  test("present() should render 'list' page with status 200", async () => {
    const todoList = new TodoList("1", "default", [{id: "2", text: "todo"}]);
    presenter.present(todoList);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.render).toHaveBeenCalledExactlyOnceWith("list", {
      listTitle: expect.any(String),
      todos: todoList.todos,
    });
  });

  test("presentError() should render '404' page with status 404", async () => {
    presenter.presentError(DefaultTodoListError.NotFound);
    expect(res.status).toHaveBeenCalledExactlyOnceWith(404);
    expect(res.render).toHaveBeenCalledExactlyOnceWith("404");
  });
});
