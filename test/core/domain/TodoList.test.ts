import {describe, test, expect} from "vitest";
import {TodoList} from "../../../src/core/domain/TodoList";

describe("TodoList entity", () => {
  test("getSize() should return 0 when there is no todo list", () => {
    const todoList = new TodoList("todoList", "My todo list");

    expect(todoList.getSize()).toBe(0);
  });

  test("getSize() should return 0 when todo list is empty", () => {
    const todoList = new TodoList("todoList", "My todo list", []);

    expect(todoList.getSize()).toBe(0);
  });

  test("getSize() should return the number of todos", () => {
    const todoList = new TodoList("todoList", "My todo list", [
      {id: "todo1", text: "Todo 1"},
      {id: "todo2", text: "Todo 2"},
    ]);

    expect(todoList.getSize()).toBe(2);
  });
});
