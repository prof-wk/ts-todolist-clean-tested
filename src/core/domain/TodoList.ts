export type Todo = {
  id: string;
  text: string;
};

export class TodoList {
  constructor(
    private _id: string,
    private _listName: string,
    private _todos: Todo[] = [],
  ) {}

  get id() {
    return this._id;
  }

  get listName() {
    return this._listName;
  }

  get todos() {
    return this._todos;
  }
}
