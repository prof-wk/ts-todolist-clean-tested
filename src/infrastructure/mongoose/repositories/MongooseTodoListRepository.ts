import {TodoListRepository} from "../../../core/ports/repositories/TodoListRepository";
import {TodoList} from "../../../core/domain/TodoList";
import {mapTodoList, TodoListModel} from "../models/TodoListModel";

export class MongooseTodoListRepository implements TodoListRepository {
  async findByName(listName: string): Promise<TodoList | null> {
    const todoList = await TodoListModel.findOne({listName});
    if (todoList) {
      return mapTodoList(todoList);
    }
    return null;
  }

  async create(listName: string): Promise<TodoList> {
    const todoList = await new TodoListModel({listName, todos: []}).save();
    return mapTodoList(todoList);
  }

  async addTodo(listName: string, todoText: string): Promise<void> {
    await TodoListModel.updateOne(
      {listName},
      {$push: {todos: {text: todoText}}},
    );
  }

  async removeTodo(listName: string, todoId: string): Promise<void> {
    await TodoListModel.updateOne(
      {listName},
      {$pull: {todos: {_id: todoId}}},
    );
  }
}
