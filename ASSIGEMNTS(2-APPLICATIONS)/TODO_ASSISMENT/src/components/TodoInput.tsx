
type TodoInputProps ={
    input: string;
    setInput: (input: string) => void;
    addTodo: () => void;   
};

function TodoInput({ input, setInput, addTodo }: TodoInputProps) {
  return (
    <div>
      <input
        className="inputclass"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new todo..."
      />

      <button
        type="button"
        className="buttonclass"
        onClick={addTodo}>
        Add Todo
      </button>
    </div>
  );
}
export default TodoInput;