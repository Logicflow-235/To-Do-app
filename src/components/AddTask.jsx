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
            <h1 style={{ fontStyle:"italic",
                fontSize:"2.9rem",
                textAlign:"center",
                fontFamily: "Georgia, Palatino Linotype, serif",
            }}>Things To Do</h1>
            <hr style={{marginBottom:"20px", 
                width:"70vw"
            }}/>
            <div style={{
                display:"flex",
                alignContent:"center",
                justifyContent:"center"
            }}>
                 <input style={{
                    width:"40%",
                    height:"35px",
                    borderRadius:"10px",
                    border:'2px solid #5C5346',
                    backgroundColor:"#ffffff",
                    paddingLeft:"10px",
                     fontSize:"1.1rem"
                 }}
                 onKeyDown={(e)=> e.key === "Enter"&& dispatch(addTask(taskText))}
                 onChange={userInput} value={taskText} type="text" placeholder="Add task"/>
                 <button style={{
                   backgroundColor:"#8B6F47" ,
                   color:"whitesmoke",
                   padding:"10px",
                   marginLeft:"10px",
                   borderRadius:'5px'
                 }} onClick={()=>{if (!taskText.trim()) return;
                  dispatch(addTask(taskText.trim()));
                   setTaskText("");}}>ADD</button>
            </div>
       
        </div>
    );
}
export default AddTask