import { configureStore } from "@reduxjs/toolkit";
import ToDoReducer from "../features/ToDo/ToDoSlice";
export const store =configureStore({
    reducer:{
        ToDo:ToDoReducer,
    }
});