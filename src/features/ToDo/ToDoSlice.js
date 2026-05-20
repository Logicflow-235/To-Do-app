import { createSlice } from "@reduxjs/toolkit";
const ToDoSlice= createSlice({
name: "ToDo",
initialState:{
    tasks:[]
},
reducers:{
    addTask: (state, action)=>{
        const newTask={
  id: Date.now(),
  text: action.payload,
  completed: false,
};
state.tasks.push(newTask);
    },
  deleteTask: (state, action)=>{
    
      state.tasks = state.tasks.filter((task)=>task.id!==action.payload )
    
  },
   setTasks: (state, action) => {
      state.tasks = action.payload;
   },
  toggleTask: (state, action)=>{
    state.tasks =state.tasks.map((task)=>task.id===action.payload ?{...task, completed:!task.completed}: task)
  }
}
});
export default ToDoSlice.reducer;
export const{addTask, setTasks, deleteTask, toggleTask}= ToDoSlice.actions