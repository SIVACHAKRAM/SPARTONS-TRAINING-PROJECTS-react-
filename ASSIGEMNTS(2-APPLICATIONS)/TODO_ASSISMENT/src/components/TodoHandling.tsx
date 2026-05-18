import { useState, useEffect, useMemo, useCallback } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import TodoFilters from "./TodoFilters";

export type Todo = {
  id: number;
  text: string;
  completed: boolean;
}; 
function TodoHandler() {
  
  const [input, setInput] = useState("");
  const [todosList, setTodosList] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      return JSON.parse(saved);
    } else {
      return [];
    }
  });

  const [filter, setFilter] =
    useState<"all" | "active" | "completed">("all");
    useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todosList));
  }, [todosList]);

  
  const addTodo = useCallback(() => {
    setTodosList((prev) => [
      ...prev,
      { id: Date.now(), text: input, completed: false },
    ]);

    setInput("");
  }, [input]);

  
  const editTodo = useCallback((id: number) => {
    setTodosList((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }, []);

  
  const deleteTodo = useCallback((id: number) => {
    setTodosList((prev) => prev.filter((t) => t.id !== id));
  }, []);


  
  const filteredTodos = useMemo(() => {
    if (filter === "active") return todosList.filter((t) => !t.completed);
    if (filter === "completed") return todosList.filter((t) => t.completed);
    return todosList;
  }, [filter, todosList]);

  
  const clearCompleted = () => {
    setTodosList((prev) => prev.filter((t) => !t.completed));
  };

  const resetAll = () => setTodosList([]);

  return (
    <div className="App">
      <h1>Todo App</h1>

      <TodoInput input={input} setInput={setInput} addTodo={addTodo} />

      <TodoFilters setFilter={setFilter} />

      <TodoList
        todosList={filteredTodos}
        editTodo={editTodo}
        deleteTodo={deleteTodo}
      />

      <p>
        Active: {todosList.filter((t) => !t.completed).length} | Completed:{" "}
        {todosList.filter((t) => t.completed).length}
      </p>

      <button onClick={clearCompleted}>Clear Completed</button>
      <button onClick={resetAll}>Reset All</button>
    </div>
  );
}

export default TodoHandler;
