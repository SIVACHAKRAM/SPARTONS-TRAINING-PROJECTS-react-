
// import { useState } from 'react';
// import TodoInput from './components/TodoInput';
// import TodoList from './components/TodoList';
// import TodoActions from './components/TodoActions';
// import './App.css'

// function App() {

//    const[todo,setTodo] = useState<string>("");
//    const[todos, setTodos] = useState<string[]>([]);
   
//    const addTodo = () => {
//     if(todo.trim()=== "") return;
//     setTodos([...todos, todo]);
//     setTodo("");
//    };

//   const resetTodos = () => setTodos([]);


//   return (
//     <>
//     <div className='main'>

//         <div id="firstdiv">
//           <header>  
//           <h1> My Todo List </h1>
//           <p> Stay Organized and productive </p>
//           </header>
//         </div>

//         <TodoInput
//           todo={todo}
//           setTodo={setTodo}
//           addTodo={addTodo}
//         />
//        <TodoList todos={todos} />

//       {/* ACTIONS COMPONENT */}
//       <TodoActions
//         total={todos.length}
//         resetTodos={resetTodos}
//       />



//       <div id="secondMainDiv" className="secondMainclass">
//           <form className="formclass">
          
//           <input className="inputclass"  id="inputid" type="text" placeholder="Add a new todo..."/>
//           <button  type="button" className="buttonclass" id="buttonid" onClick={AddTodo}>Add Todo</button>
      
        

//           <div className="divA">
//               <button className="allbutton">ALL</button>
//               <button className="activebutton"> Active</button>
//               <button className="completedbutton">Completed</button>
//           </div>


//           <div className="divB">
//               <p className="paraclass"> 0 active, 0 completed</p>
//               <button className="clearcommandbutton"> Clear Completed</button>
//           </div>

//           <br/>

//           <div className="divC"></div>


//           <div className="divD">
//               <button className="resetButton">Reset All Todos</button>
//           </div>


//           </form>
//       </div>
//     </div>



//     </>
//   )
// }

// export default App

import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilters from "./components/TodoFilters";
import './App.css'

export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};


function App() {
  const [input, setInput] = useState("");
  const [todosList, setTodosList] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodosList([...todosList, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };

  const editTodo = (id: number) => {
    setTodosList(
      todosList.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodosList(todosList.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodosList(todosList.filter((t) => !t.completed));
  };

  const resetAll = () => setTodosList([]);

  const filtered = todosList.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div style={{ padding: 20 }}>
      <h1>Todo App</h1>

      <TodoInput input={input} setInput={setInput} addTodo={addTodo} />

      <TodoFilters setFilter={setFilter} />

      <TodoList
        todosList={filtered}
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

export default App;
