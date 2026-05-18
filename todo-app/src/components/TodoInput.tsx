type Props = {
  input: string;
  setInput: (v: string) => void;
  addTodo: () => void;
};

function TodoInput({ input, setInput, addTodo }: Props) {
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
        onClick={addTodo}
      >
        Add Todo
      </button>
    </div>
  );
}

export default TodoInput;
