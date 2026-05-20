import {useSelector,useDispatch} from "react-redux";
import { toggleTask, deleteTask } from "../features/ToDo/ToDoSlice";
import { useState } from "react";
function AddList(){
    const dispatch = useDispatch();
    const tasks = useSelector((state)=>state.ToDo.tasks);
    const [activeTab, setActiveTab]= useState("mission");
    function toggleList(listName){
        setActiveTab(listName);
    }
    return (
        <div style={{
            display:"flex",
            justifyContent:"space-between",
            backgroundColor:"#E4D9C3",
            border:'2px solid #5C5346',
            borderRadius:'15px',
            padding:'20px',
            gap:'50px'
           }}>
            
           <div>
            <h2 onClick={() => toggleList("mission")}>Mission List</h2>
            {activeTab=== "mission" &&(
            <ul style={{ listStyle:"none",padding:0}}>
                {
                    tasks.filter((task)=>
                        task.completed=== false).map( (task)=>(
                           <li key={task.id}>
                                <label><input
                                style={{
                                    width:"13px",
                                verticalAlign:"center",
                                height: "13px",
                                cursor: "pointer",
                                border: "2px solid #ffffff",
                                borderRadius:'50%',
                                accentColor:'#dd870f',
                                transition: "0.2s",
                                }}
                                type="checkbox" checked={task.completed} onChange={()=>{dispatch(toggleTask(task.id))}}/>{task.text}  </label>
                               <button type="button" onClick={()=>{dispatch(deleteTask(task.id))}}>X</button>
                            </li>))       
                 }
                
                
           </ul>)}
           </div>
           <div>
             <h2 onClick={() => toggleList("completed")}> Completed Tasks</h2>
             {activeTab==="completed" &&(
             <ul style={{ listStyle:"none",padding:0}}>
                {
                    tasks.filter((task)=>
                        task.completed=== true).map( (task)=>(
                           <li key={task.id}
                           style={{ textDecoration:"line-through",
                            color:'#5C5346'
                           }}>
                                <label><input style={{
                                    appearance: "none",
                                    width:"13px",
                                verticalAlign:"center",
                                height: "13px",
                                cursor: "pointer",
                                border: "2px solid #7e6746",
                                borderRadius:'50%'
                                }} 
                                type="checkbox" checked={task.completed} onChange={()=>{dispatch(toggleTask(task.id))}}/>{task.text}  </label>
                               <button style={{ border:"none",
                                backgroundColor:"#E4D9C3"
                               }} type="button" onClick={()=>{dispatch(deleteTask(task.id))}}>X</button>
                            </li>))       
                 }
            </ul>)}
           </div>
        </div>
    );
}
export default AddList