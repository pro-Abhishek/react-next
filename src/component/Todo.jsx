import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, removeTask } from "../store";

const Todo = () => {
  const task = useSelector((state) => state.testReducer.tasks);
  const [inputValue, setInputValue] = useState("");
  const dispatch = useDispatch();
  const handleAdd = () => {
    if (inputValue.trim()) {
      // Dispatch action to add task
      dispatch(addTask(inputValue));
      // Clear input field after adding
    }
    setInputValue("");
  };

  const handleDelete = (index) => {
    dispatch(removeTask(index));
  };
  return (
    <>
      <div>
        <h1>Todo</h1>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={handleAdd}>add</button>
        <ul>
          {task.map((item, index) => (
            <li key={index}>
              {index} : {item}
              <button onClick={() => handleDelete(index)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Todo;
