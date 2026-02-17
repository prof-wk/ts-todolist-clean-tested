import mongoose, {Schema, Types} from "mongoose";
import {TodoList} from "../../../core/domain/TodoList";

export interface ITodoList {
  _id: Types.ObjectId;
  listName: string;
  todos: {
    _id: Types.ObjectId;
    text: string;
  }[];
}

export const TodoListModel = mongoose.model(
  "TodoList",
  new Schema<ITodoList>({
    listName: {required: true, type: String},
    todos: {
      type: [{text: {type: String, required: true}}],
      required: true,
    },
  }),
);

export const mapTodoList = (todo: ITodoList) => {
  return new TodoList(
    todo._id.toString(),
    todo.listName,
    todo.todos.map(el => ({
      id: el._id.toString(),
      text: el.text,
    })),
  );
};
