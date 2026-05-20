import AddTask from "./components/AddTask";
import AddList from "./components/Addlist";
import { useDispatch, useSelector } from "react-redux";
import {useEffect } from "react";
import { setTasks } from "./features/ToDo/ToDoSlice";
function App (){
    const dispatch= useDispatch();
  
    const tasks= useSelector((state)=>state.ToDo.tasks)
  
   useEffect(() => {
   const storedTasks = localStorage.getItem("tasks");

   if (storedTasks) {
      const parsedTasks = JSON.parse(storedTasks);

      dispatch(setTasks(parsedTasks));
   }
}, []);
      useEffect(() => {
   if (tasks.length > 0) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
   }
}, [tasks]);
  return(
    <div style={{display:"flex",
      justifyContent:"center",
      alignItems:"center",
      flexDirection:"column",
      height:"100vh",
     
    }}>
      <AddTask/>
      <AddList/>
    </div>
    
  );
}
export default App