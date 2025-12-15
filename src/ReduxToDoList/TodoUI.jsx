import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addtodo, deletetodo } from "./TODoSlice";

const TodoUI = () => {
  const [todoValue, settodoValue] = useState("");
  const updatedTodo = useSelector(
    (state) => state.todoReducer.todoitem
  );
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (todoValue.trim() === "") return;
    dispatch(addtodo(todoValue));
    settodoValue("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200">
      <div className="w-full max-w-md bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl p-6">
        
        {/* Title */}
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          📝 My Todo List
        </h1>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex gap-2 mb-6"
        >
          <input
            type="text"
            placeholder="Add a new task..."
            value={todoValue}
            onChange={(e) => settodoValue(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300
                       focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-purple-500 text-white
                       hover:bg-purple-600 transition font-semibold"
          >
            Add
          </button>
        </form>

        {/* Todo List */}
        <ul className="space-y-3">
          {updatedTodo.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between bg-white
                         rounded-lg px-4 py-2 shadow-sm hover:shadow-md transition"
            >
              <span className="text-gray-700">
                {item.text}
              </span>

              <button
                onClick={() => dispatch(deletetodo(item.id))}
                className="text-sm px-3 py-1 rounded-md
                           bg-red-100 text-red-600
                           hover:bg-red-200 transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Empty State */}
        {updatedTodo.length === 0 && (
          <p className="text-center text-gray-500 mt-6">
            No tasks yet ✨
          </p>
        )}
      </div>
    </div>
  );
};

export default TodoUI;
