type Props = {
  setFilter: (f: "all" | "active" | "completed") => void;
};

function TodoFilters({ setFilter }: Props) {
  return (
    <div className="divA">
      <button className="allbutton" onClick={() => setFilter("all")}>ALL</button>
      <button className="activebutton" onClick={() => setFilter("active")}>Active</button>
      <button className="completedbutton" onClick={() => setFilter("completed")}>Completed</button>
    </div>
  );
}

export default TodoFilters;
