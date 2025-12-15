import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todoitem: JSON.parse(localStorage.getItem("todolist")) || [
    { id: 1, text: "Item1" }
  ]
};

export const TODoSlice = createSlice({
  name: "TodoList",
  initialState,
  reducers: {
    addtodo: (state, action) => {
      state.todoitem.push({
        id: nanoid(),
        text: action.payload
      });
      localStorage.setItem(
        "todolist",
        JSON.stringify(state.todoitem)
      );
    },
    deletetodo: (state, action) => {
      state.todoitem = state.todoitem.filter(
        item => item.id !== action.payload
      );
      localStorage.setItem(
        "todolist",
        JSON.stringify(state.todoitem)
      );
    }
  }
});

export const { addtodo, deletetodo } = TODoSlice.actions;
export default TODoSlice.reducer;
