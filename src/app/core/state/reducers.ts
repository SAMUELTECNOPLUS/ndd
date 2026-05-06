import { createReducer, on } from "@ngrx/store";
import { State } from "../../interface/state.interface";
import { taskActions } from "./actions";

export const initialState: State = ({
    tasks: [],
    loading: false,
    id: 0,
})

export const taskReducer = createReducer(
    initialState,
    on(taskActions.loadTasks, (state) => ({
        ...state,
        loading: true
    })),
    on(taskActions.addTask, (state, { task }) => ({
        ...state,
        tasks: [...state.tasks, task]
    })),
    on(taskActions.deleteTask, (state, { id }) => ({
        ...state,
        tasks: state.tasks.filter((_, index) => index !== id)
    })),
    on(taskActions.clearAll, () => initialState)



)