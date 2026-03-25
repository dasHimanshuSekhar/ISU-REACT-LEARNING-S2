import { useState } from 'react';

function TodoList() {

  const [todos, setTodos] = useState([
    { id: 1, task: 'No Meat Eating' },
    { id: 2, task: 'No Gambling' },
    { id: 3, task: 'No Intoxication' },
    { id: 4, task: 'No Illiciate Relation' },
  ]);

  return (
    <div>
      <h1>My Todo List</h1>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.task}
            <button>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;