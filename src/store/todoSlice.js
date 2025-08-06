import { createSlice } from '@reduxjs/toolkit';
const loadFromLocalStorage=() => {
  try{
    const serializedState=localStorage.getItem('todos');
    if (serializedState===null) return [];
    return JSON.parse(serializedState);
  }
  catch (e){
    console.error("Could not load todos", e);
    return [];
  }
};
const saveToLocalStorage=(state) =>{
  try{
    const serializedState=JSON.stringify(state);
    localStorage.setItem('todos', serializedState);
  } catch (e){
    console.error("Could not save todos", e);
  }
};
const initialState=loadFromLocalStorage();
export const todoSlice=createSlice({
  name: 'todos',
  initialState,
  reducers:{
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now(),
        text: action.payload,
        completed: false,
      };
      state.push(newTodo);
      saveToLocalStorage(state);
    },
    toggleTodo: (state, action) =>{
      const todo=state.find(todo => todo.id === action.payload);
      if (todo) {
        todo.completed=!todo.completed;
        saveToLocalStorage(state);
      }
    },
    editTodo: (state, action) =>{
      const { id, newText } = action.payload;
      const todo = state.find(todo => todo.id === id);
      if (todo) {
        todo.text = newText;
        saveToLocalStorage(state);
      }
    },
    deleteTodo: (state, action) => {
      const newState = state.filter(todo => todo.id !== action.payload);
      saveToLocalStorage(newState);
      return newState;
    },
  },
});
export const { addTodo, toggleTodo, editTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;