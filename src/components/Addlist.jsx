import {useSelector,useDispatch} from "react-redux";
import { toggleTask, deleteTask } from "../features/ToDo/ToDoSlice";
function AddList(){
    const dispatch = useDispatch();
    const tasks = useSelector((state)=>state.ToDo.tasks);
    
   
    return (
        <div style={{
            display:"flex",
            justifyContent:"space-between",
            backgroundColor:"#E4D9C3",
            border:'2px solid #5C5346',
            borderRadius:'15px',
            padding:'20px',
            gap:'30%',
            width:'70vw'
           }}>
            
           <div>
            <h2>Mission List</h2>
            
            <ul style={{ listStyle:"none",padding:0}}>
                {
                    tasks.filter((task)=>
                        task.completed=== false).map( (task)=>(
                           <li key={task.id}>
                                <label><input
                                style={{
                                    width:"13px",
                                verticalAlign:"middle",
                                height: "13px",
                                cursor: "pointer",
                                accentColor:'#dd870f',
                                transition: "0.2s",
                                }}
                                type="checkbox" checked={task.completed} onChange={()=>{dispatch(toggleTask(task.id))}}/>{task.text}  </label>
                               <button style={{ border:"none",
                                backgroundColor:"#E4D9C3"
                               }} type="button" onClick={()=>{dispatch(deleteTask(task.id))}}>X</button>
                            </li>))       
                 }
                
                
           </ul>
           </div>
           <div>
             <h2> Completed Tasks</h2>
             
             <ul style={{ listStyle:"none",padding:0}}>
                {
                    tasks.filter((task)=>
                        task.completed=== true).map( (task)=>(
                           <li key={task.id}
                           style={{ textDecoration:"line-through",
                            color:'#5C5346',
                           
                           }}>
                                <label><input style={{
                                width:"13px",
                                verticalAlign:"middle",
                                height: "13px",
                                cursor: "pointer",
                                accentColor:'#dd870f'
                                }} 
                                type="checkbox" checked={task.completed} onChange={()=>{dispatch(toggleTask(task.id))}}/>{task.text}  </label>
                               <button style={{ border:"none",
                                backgroundColor:"#E4D9C3"
                               }} type="button" onClick={()=>{dispatch(deleteTask(task.id))}}>X</button>
                            </li>))       
                 }
            </ul>
           </div>
        </div>
    );
}
export default AddList