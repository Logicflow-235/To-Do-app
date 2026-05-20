import {useSelector,useDispatch} from "react-redux";
import { toggleTask, deleteTask } from "../features/ToDo/ToDoSlice";
function AddList(){
    const dispatch = useDispatch();
    const tasks = useSelector((state)=>state.ToDo.tasks)
    return (
        <div>
            <h2>Mission List</h2>
           <div>
            <ul>
                {
                    tasks.filter((task)=>
                        task.completed=== false).map( (task)=>(
                           <li key={task.id}>
                                <label><input type="checkbox" checked={task.completed} onChange={()=>{dispatch(toggleTask(task.id))}}/>{task.text}  </label>
                               <button type="button" onClick={()=>{dispatch(deleteTask(task.id))}}>X</button>
                            </li>))       
                 }
                
                
           </ul>
           </div>
           <div>
             <h2>Completed Tasks</h2>
             <ul>
                {
                    tasks.filter((task)=>
                        task.completed=== true).map( (task)=>(
                           <li key={task.id}>
                                <label><input type="checkbox" checked={task.completed} onChange={()=>{dispatch(toggleTask(task.id))}}/>{task.text}  </label>
                               <button type="button" onClick={()=>{dispatch(deleteTask(task.id))}}>X</button>
                            </li>))       
                 }
            </ul>
           </div>
        </div>
    );
}
export default AddList