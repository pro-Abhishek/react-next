import { createStore } from "redux";
import { composeWithDevTools } from "redux-devtools-extension";
import { configureStore } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
};

const testReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    case "REMOVE_TASK":
      const updatedTasks = state.tasks.filter(
        (task, idx) => idx !== action.payload
      );
      return {
        ...state,
        tasks: updatedTasks,
      };
    default:
      return state;
  }
};

// Action creators
export const addTask = (data) => {
  return {
    type: "ADD_TASK",
    payload: data,
  };
};

export const removeTask = (index) => {
  return {
    type: "REMOVE_TASK",
    payload: index,
  };
};

// export const store = createStore(testReducer, composeWithDevTools());

// store.dispatch(addTask("Learn Redux"));
// store.dispatch(addTask("Build a Redux app"));
// store.dispatch(addTask("Test Redux functionality"));

// export default store;

export const store = configureStore({
  reducer: {
    testReducer,
  },
});

store.dispatch(addTask("Learn Redux"));
store.dispatch(addTask("Build a Redux app"));
store.dispatch(addTask("Test Redux functionality"));
