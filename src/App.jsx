import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo, editTodo, deleteTodo } from './store/todoSlice';
import TodoItem from './components/TodoItem';
import FilterButtons from './components/FilterButtons';
function App(){
  const [text, setText]=useState('');
  const [filter, setFilter]=useState('all');
  const todos = useSelector(state => state.todos);
  const dispatch=useDispatch();
  const handleAddTodo=() =>{
    if (text.trim()){
      dispatch(addTodo(text));
      setText('');
    }
  };
  const filteredTodos=todos.filter(todo => {
    if (filter==='all') return true;
    if (filter==='completed') return todo.completed;
    if (filter==='active') return !todo.completed;
    return true;
  });
  return(
    <div className="app">
      <h1>Todo List</h1>
      <div className="add-todo">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task"
        />
        <button onClick={handleAddTodo}>Add</button>
      </div>
      <FilterButtons filter={filter} setFilter={setFilter} />
      <ul className="todo-list">
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={() => dispatch(toggleTodo(todo.id))}
            onEdit={(newText) => dispatch(editTodo({ id: todo.id, newText }))}
            onDelete={() => dispatch(deleteTodo(todo.id))}
          />
        ))}
      </ul>
    </div>
  );
}
export default App;