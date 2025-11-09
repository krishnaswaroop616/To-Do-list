import TodoItem from "./TodoItem";

export default function TodoList({ todos, toggleTodo, deleteTodo }) {
  if (todos.length === 0)
    return <p className="text-center text-light fs-4 fw-semibold mt-4">No tasks yet! <i class="fa-solid fa-fire text-warning"></i></p>;

  return (
    <ul className="list-group mt-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
        />
      ))}
    </ul>
  );
}