import TodoItem from "./TodoItem";

function TodoList({ todos, onDeleteTodo, onToggleTodo, onEditTodo }) {
  if (todos.length === 0) {
    return (
      <div className="rounded-xl bg-slate-50 p-5 text-center text-slate-500">
        Belum ada todo.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDeleteTodo={onDeleteTodo}
          onToggleTodo={onToggleTodo}
          onEditTodo={onEditTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;