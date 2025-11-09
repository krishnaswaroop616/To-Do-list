export default function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li className={`list-group-item d-flex justify-content-between align-items-center mt-2 ${todo.completed ? 'list-group-item-success' : ''}`}>
      
      <span onClick={() => toggleTodo(todo.id)}  className={`flex-grow-1 me-2 ${todo.completed ? 'text-decoration-line-through text-muted' : ''}`} style={{ cursor: 'pointer' }} >{todo.text}</span>
      
      <button onClick={() => deleteTodo(todo.id)}  className="btn btn-sm " ><i class="fa-solid fa-circle-xmark fs-5 text-danger"></i></button> 
    </li>
  );
}