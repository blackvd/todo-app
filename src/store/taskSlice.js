import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [],
  },
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(),
        description: action.payload,
        isDone: false
      }
      state.tasks.push(newTask)
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload)
    },

    editTask: (state, action) => {
      const {id, description} = action.payload
      const task = state.tasks.find(task => task.id === id)
      if(task) {
        task.description = description
      }
    },

    toggleTask: (state, action) => {
      const task = state.tasks.find(task => task.id = action.payload)
      if(task) {
        task.isDone = !task.isDone
      }
    }
  }
})

export const { addTask, deleteTask, editTask, toggleTask } = taskSlice.actions;
export default taskSlice.reducer;