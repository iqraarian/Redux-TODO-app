import React, { useState } from 'react';
function TodoItem({ todo, onToggle, onEdit, onDelete }){
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const handleEdit = () =>{
    if (editText.trim()){
      onEdit(editText);
      setIsEditing(false);
    }
  };
  return(
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {isEditing ?(
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <button onClick={handleEdit}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={onToggle}
          />
          <span className="todo-text">{todo.text}</span>
          <div className="todo-actions">
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={onDelete}>Delete</button>
          </div>
        </>
      )}
    </li>
  );
}
export default TodoItem;
