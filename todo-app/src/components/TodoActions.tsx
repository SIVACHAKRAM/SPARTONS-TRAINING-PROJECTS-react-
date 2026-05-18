type TodoActionsProps = {
    total: number;
    resetTodos: ()=>void;
};

function TodoActions (props:TodoActionsProps){
    return (
        <div>
            <p>{props.total} active</p>
            <button onClick = {props.resetTodos}> Reset All</button>
        </div>
    );
}

export default TodoActions;