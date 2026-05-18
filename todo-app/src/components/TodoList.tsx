import type { Todo } from "../App";

type TodoListProps = {
  todosList: Todo[];
  editTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
};

function TodoList({ todosList, editTodo, deleteTodo }: TodoListProps) {
  return (
    <div>
      {todosList.length === 0 && <p>No todos yet</p>}

      {todosList.map((t) => (
        <div>
          <input
            type="checkbox"
            checked={t.completed}
            onChange={() => editTodo(t.id)}
          />

          <span >
            {t.text}
          </span>

          <button onClick={()=>editTodo(t.id)}>Edit</button>
          <button onClick={() => deleteTodo(t.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default TodoList;
