import {useDispatch } from "react-redux";
import { useState } from "react";
import { addTask } from "../features/ToDo/ToDoSlice";
function AddTask(){
    const dispatch = useDispatch();
    const [taskText, setTaskText]= useState("");
    function userInput(e){
        setTaskText(e.target.value)
    }
    return(
        <div>
        <input onChange={userInput} value={taskText} type="text" placeholder="Add task"/>
        <button onClick={()=>{dispatch(addTask(taskText)); setTaskText("");}}>ADD</button>
        </div>
    );
}
export default AddTask