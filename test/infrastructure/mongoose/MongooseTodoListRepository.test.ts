import mongoose, {Connection} from "mongoose";
import {beforeEach, beforeAll, afterEach, afterAll, describe, expect, test} from "vitest";
import {
  startMongoDbMemoryServer,
  stopMongoDbMemoryServer,
  clearMongoDbMemoryServer,
} from "../../../src/infrastructure/mongoose/mongodb-memory-server";
import {MongooseTodoListRepository} from "../../../src/infrastructure/mongoose/repositories/MongooseTodoListRepository";

describe("GetDefaultList use-case", () => {
  let repo: MongooseTodoListRepository;
  let conn: Connection;

  beforeAll(async () => conn = await startMongoDbMemoryServer());
  beforeEach(async () => repo = new MongooseTodoListRepository());
  afterEach(async () => await clearMongoDbMemoryServer());
  afterAll(async () => await stopMongoDbMemoryServer());

  test("findByName() should find find a todo list by its name", async () => {
    const listName = "listName";
    const todoData = {_id: new mongoose.Types.ObjectId(), text: "todoText"};
    const data = {
      _id: new mongoose.Types.ObjectId(),
      listName,
      todos: [todoData],
    };
    await conn.collection("todolists").insertOne(data);
    const todoList = await repo.findByName(listName);
    const todo = todoList?.todos?.[0];
    expect(todoList).not.toBeNull();
    expect(todoList?.id).toBe(data._id.toString());
    expect(todoList?.listName).toBe(data.listName);
    expect(todo?.id).toBe(todoData._id.toString());
    expect(todo?.text).toBe(todoData.text);
  });
});
